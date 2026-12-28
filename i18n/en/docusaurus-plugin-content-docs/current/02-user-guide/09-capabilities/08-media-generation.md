---
title: Media Generation
description: Generate, edit, and improve images or videos with GenerateImage, GenerateVideo, and BeautifyImage.
keywords: [image generation, video generation, GenerateImage, GenerateVideo, BeautifyImage, text-to-image, text-to-video, AI art]
---

# Media Generation

DesireCore can use configured compute connections to generate images and videos, or apply fixed image processing locally. Skills and agents can invoke media tools as part of a task. The general guide uses released v10.0.228; the official cloud single-reference and masked-editing note below describes released v10.0.235.

## Prerequisites

Open **Settings > Compute** to enter **Compute > AI Services** (also accessible from Compute in Resource Management). Enable and configure a connection for the relevant service there. Check the actual model, available quota, and material you allow it to send. Local image processing does not require an image-generation connection.

| Service type | Use |
|--------------|-----|
| `image_gen` | Text-to-image, image-to-image, multi-image fusion |
| `video_gen` | Text-to-video, image-to-video, first/last-frame video |
| `image_understanding` / `ocr` | Image understanding and text recognition (not a prerequisite for generation) |

Official cloud compute, third-party API keys, or custom connections supporting the relevant media protocol can be used. OpenAI-compatible chat alone does not imply image or video generation. An enabled connection does not make every model or input combination available; check the selected model and actual tool validation.

## GenerateImage

`GenerateImage` creates or edits images. Common capabilities include:

- Generate images from text prompts
- Use one or more reference images for image-to-image or multi-image fusion
- Adjust style, composition, size, and detail
- Display results in the conversation after output is successfully retrieved, saved, and delivered

Requested aspect ratios and dimensions may differ from actual output. The receipt reports actual pixel dimensions and ratios for each image, including requirements that are unmet or cannot be verified. Successful generation does not establish that the content, composition, or dimensions meet the request.

### Image Generation Provider Comparison

| Provider | Model | Specialty |
|----------|-------|-----------|
| MiniMax | image-01 / image-01-live | Legacy adapter forwards a single subject reference; style settings depend on the model |
| Volcengine | Seedream | Image-to-image and multiple references; quantities and edits depend on the model |
| DesireCore Cloud | Select an available model | Official cloud compute gateway compatible with the OpenAI Images protocol |
| newapi | Select a connection model | OpenAI Images-compatible relay; capabilities depend on the upstream provider |

These are protocol and model examples, not a live model catalog or a quality guarantee. The tool accepts at most 10 reference images; the number forwarded upstream is also limited by the selected connection and model.

**Official cloud single-reference editing (v10.0.235)**: after signing in, if the current account catalog offers MiniMax H3 Image, GPT Image 2.6 Sunburst, or Flare, you can use one of them to generate or edit an image from a single reference. Specify the intended official cloud connection and model in the conversation and attach a reference you authorize it to send (or reference an image from the conversation or an authorized local image). These three models accept only one reference image; do not supply it twice through both `image` and `images`. Without a reference the tool uses the text-to-image endpoint; with a valid reference it uses the editing endpoint.

For localised edits, explicitly select official cloud GPT Image 2.6 Sunburst or Flare and provide the source image and a `mask`: provide both from conversation media, authorized local files, or data URIs (not remote image URLs), as same-size, single-frame, 8-bit PNGs. The mask must have an alpha channel and contain at least one fully transparent area to edit. Fully transparent areas permit editing, fully opaque areas have the decoded original pixels restored locally, and partially transparent edges are blended by opacity. Output is a lossless PNG at the original dimensions; a different output size or transparent background request is not supported. MiniMax H3 does not support this mask feature. Even when the protected area is restored, visually inspect the edited area and its edges; this does not establish that the original image file's bytes or metadata remain identical.

For example, to recolor only the cup in a product photo blue, provide the source and a mask that is transparent only over the cup, and request that the rest be preserved. The full source image and mask are sent to the selected connection as editing inputs. A protected region is not a redaction or a way to prevent transmission of the image.

This official cloud edit flow validates the reference image, mask, and parameters before submission: invalid input is not silently converted into a text-to-image submission. If the upstream output has a format or size that prevents the mask from protecting the original pixels, the tool does not automatically resubmit. Check the actual call and billing records before deciding whether to retry. A local validation failure before submission is distinct from a download, processing, or delivery failure after submission.

### Usage Examples

Describe the image you want directly in conversation:

> "Generate a cyberpunk city nightscape with neon lights reflecting on rain-soaked streets."

To generate based on a reference image:

> "Using this product photo, generate one white-background e-commerce hero image. I would like 1536×1024; report the actual dimensions." (attach an image you allow the selected connection to receive)

## GenerateVideo

`GenerateVideo` creates videos. Common capabilities include:

- **Text-to-video**: generate video from a text description
- **Image-to-video**: use an image as the first frame
- **First/last-frame constraints**: specify both frames to control camera movement
- **Multi-image subject reference**: provide character or object references (consistency is not guaranteed)
- **Reference video/audio**: only for models that support those inputs; input combinations are validated

### Video Generation Provider Comparison

| Provider | Model | Supported inputs |
|----------|-------|-----------------|
| MiniMax | Hailuo / S2V | Different models support text, first frame, first/last frame, or subject references |
| Volcengine | Seedance | Supported models accept first/last frame, multiple references, or video/audio; arbitrary combinations are not guaranteed |
| DashScope | HappyHorse / Wan 3.0 | Select first-frame or multi-reference mode by model; some models support more inputs |
| DesireCore Cloud | Select an available model | Official cloud compute; supported inputs depend on model and protocol |

:::tip Asynchronous Generation
Video generation is usually asynchronous at the provider. After successful submission, the tool in the current run waits and polls; a playable result can be delivered only after the video is retrieved, downloaded, and saved successfully.

A local timeout, stopped wait, or query failure does not establish that the remote job was cancelled, failed, or incurred no charge. If the original receipt explicitly provides a queryable `operation_ref`, the agent can use `GenerateVideo` with `query` to check and attempt to retrieve the original job in the same Run, while the reference has not expired and the original authorization and connection remain valid, without resubmitting. An ordinary upstream request ID is not a substitute for this reference. Without a queryable receipt, check the provider’s job and billing status before deciding whether to generate again.
:::

## BeautifyImage

`BeautifyImage` applies fixed local algorithms to JPEG, PNG, or WebP; it is not a general quality-enhancement or repainting tool. It accepts media attachments or image files within the authorized work directories.

- `trim`: removes uniform-color borders by default. It skips a crop that may remove too much content and cannot identify complex backgrounds or subjects.
- `center`: adds the requested padding around the image; select both operations to trim and then pad.
- `remove_portrait_background`: offline portrait-only background removal, when supported by the platform and local resources. Use it alone to output transparent PNG; arbitrary object segmentation is not promised.

The original is preserved and new images are saved separately. If nothing changes or a safeguard is triggered, a successful receipt may contain only an explanation, not a new image.

:::caution A local algorithm does not make the entire workflow offline
The default `modelPreview=true` gives the result image pixels to the current model. With a remote model, the result may be sent remotely and incur vision-input charges. Local trimming is not evidence that the image was never uploaded.

If images must not be uploaded, explicitly ask the agent not to preview the original with Read or a remote vision tool and to use `modelPreview=false` with `BeautifyImage`. This delivers only the current result as a local media attachment (up to 10 MiB) and gives the model a reference and processing information, not result pixels; failure does not fall back to sending result pixels. If the receipt says the resource was not retained, no usable delivery reference is available. It cannot retract earlier image submissions or restrict other tools. Unless local vision is verified, inspect the result on your device; the agent cannot claim that it contains no phone numbers, QR codes, or other content.
:::

## Approvals and Costs

Media generation may consume the selected connection’s API quota or account credits. In released v10.0.228, all three tools declare low risk and do not require a confirmation prompt for every call; actual tool use remains subject to tool permissions, approval mode, and connection configuration. The absence of a confirmation prompt does not imply free use, no upload, or additional authorization.

Before starting, specify the allowed connection, material, and quantity; confirm the permitted disclosure of sensitive images. A creation receipt, generation completion, successful saving/delivery, and actual provider charges are separate states. After a stop or failure, check the real receipt and provider usage/billing rather than inferring cost from a success or error in the conversation.

## Best Practices

- Use a vision model when you need to "understand" an image; image generation models are for creating images
- Choose a chat model for conversation; image/video generation models do not appear in the regular model selector
- For production assets, if vision input is permitted, ask the agent to review text, composition, and obvious errors. If images must not be sent out, inspect them locally or use a vision model already verified to run locally.
