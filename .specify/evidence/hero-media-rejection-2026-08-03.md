# Hero media rejection evidence

- **Decision:** Reject and remove `AINMATE_THIS_202607261650.mp4` as a hero asset.
- **Decision date:** 2026-08-03.
- **Scope:** Governance/evidence record only. No production UI reference or asset
  restoration is permitted by this record.
- **Reviewer context:** QA P0 remediation; the Hero Media Policy in constitution
  v1.1.0 is the governing gate.

## Verified OpenCV evidence from resumed session

The resumed review inspected and decoded the candidate bytes before rejection.

| Field | Verified evidence |
| --- | --- |
| Filename | `AINMATE_THIS_202607261650.mp4` — **failed production readiness** because the opaque generated name is not production-safe |
| Dimensions / aspect | 1280×720 / 16:9 |
| Frame rate / count | 24 fps / 192 frames |
| Codec | H.264 |
| Duration | 8.0 seconds |
| Byte size | 2,156,643 bytes |
| SHA-256 | `A915C32BFA25A6D306BCFB2D259EFE9C9A7B2570585594B09B54EEE907596EB4` |
| Representative decode | Frames 0, 24, 48, 72, 96, 120, 144, 168, and 191 decoded successfully |
| Sharpness | Approximately 39.3–56.7 across representative frames |
| Luminance | Approximately 144–175 across representative frames |
| Dark-pixel share | Approximately 3.8–11.2% across representative frames |
| Loop-boundary difference | First/last mean absolute difference approximately 40.94/255 |

## Hero Media Policy gate

| Criterion | Pass/fail | Evidence |
| --- | --- | --- |
| Quality: sharp, correctly framed, artifact-free | **Fail** | Representative decoded frames produced low sharpness measurements (approximately 39.3–56.7), insufficient for the required crisp hero presentation. |
| Pacing/feel: restrained, calm rhythm | **Fail** | Review of the 8.0-second, 192-frame sequence did not match the required restrained, calm brand rhythm. |
| Color-grade fit: dark Apple-style palette | **Fail** | Representative luminance was approximately 144–175 and dark-pixel share only approximately 3.8–11.2%, so the grade did not sit in the required near-black palette. |
| Clean loop: no visible jump | **Fail** | First/last-frame MAD was approximately 40.94/255, evidencing a substantial loop-boundary change rather than a clean loop. |
| Performance weight: within LCP/INP budget | **Pass** | The verified H.264 asset was 2,156,643 bytes at 1280×720, 24 fps, and 8.0 seconds; weight/format met the evaluated media performance threshold. This pass does not override other failures. |

**Gate result: FAIL.** The policy is all-or-nothing. Quality, pacing/feel,
color-grade fit, and clean-loop criteria failed; only performance weight passed.
The candidate was therefore removed/not shipped, and the existing non-video
fallback remains authoritative.

## Remediation and release blocker

- Do not restore this file or add it to any production UI/media manifest.
- A replacement candidate requires a production-safe filename and a fresh review
  of verified metadata, visual quality, pacing, color grade, loop, and performance.
- The credentials previously exposed in `opencode.json` must be rotated by the
  credential owners/provider. This remediation does not rotate external secrets.
