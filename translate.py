"""Translate only the prose collected by the Markdown parser."""
import json
import os
import re
import sys

import torch
from transformers import AutoModelForSeq2SeqLM, AutoTokenizer

model_id = "VietAI/envit5-translation"
revision = "840bc88104d5a4277af740eaedb024df8c3093e7"
torch.set_num_threads(min(4, os.cpu_count() or 1))
tokenizer = AutoTokenizer.from_pretrained(model_id, revision=revision)
model = AutoModelForSeq2SeqLM.from_pretrained(model_id, revision=revision).eval()


@torch.inference_mode()
def translate(text):
    ids = tokenizer("vi: " + text, return_tensors="pt").input_ids
    if ids.shape[1] > 320:
        # Split long paragraphs near the middle, preferably at a sentence boundary.
        middle = len(text) // 2
        for boundary in (r"(?<=[.!?])\s+", r"\s+"):
            cuts = [m.start() for m in re.finditer(boundary, text)
                    if len(text) // 4 < m.start() < len(text) * 3 // 4]
            if cuts:
                cut = min(cuts, key=lambda pos: abs(pos - middle))
                return translate(text[:cut]) + " " + translate(text[cut:].lstrip())
        return text  # An unusually long unbroken identifier.
    output = model.generate(ids, max_new_tokens=512, num_beams=3)[0]
    result = tokenizer.decode(output, skip_special_tokens=True).removeprefix("en:").strip()
    if not result or output[-1].item() != tokenizer.eos_token_id:
        raise ValueError("Empty or truncated translation")
    return result


json.dump([translate(text) for text in json.load(sys.stdin)], sys.stdout, ensure_ascii=False)
