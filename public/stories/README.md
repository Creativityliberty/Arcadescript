# ArcadeScript Stories

This directory contains story-json files for interactive storytelling in ArcadeScript.

## What is Story-JSON?

Story-JSON is a platform-agnostic format for creating interactive stories that users can "tap" through. Think of it as a slideshow format optimized for smartphones and tablets.

## Available Stories

- `arcadescript-demo.json` - Demo story showcasing ArcadeScript platform features

## Creating New Stories

### Method 1: Use the Story-JSON Validator

```bash
# Install validator (already installed globally)
npm install -g story-json

# Create your story JSON file
# Validate it
story-json-validate your-story.json

# Place it in this directory
cp your-story.json /path/to/public/stories/
```

### Method 2: Use the Story Creator Skill

```bash
# In Claude Code
/video-story-creator

# Request: "Create a story-json for [your topic]"
```

## Story-JSON Format

### Basic Structure

```json
{
  "version": 1,
  "title": "Your Story Title",
  "meta": {
    "author": "Author Name",
    "description": "Story description"
  },
  "pages": [
    {
      "annotation": "Page 1",
      "layers": [
        {
          "type": "container",
          "styles": {
            "backgroundColor": "#1a1a2e"
          }
        },
        {
          "type": "container",
          "styles": {
            "flexDirection": "column",
            "justifyContent": "center",
            "alignItems": "center"
          },
          "elements": [
            {
              "type": "heading1",
              "text": "Hello World",
              "styles": {
                "color": "#ffffff",
                "fontSize": 48
              }
            }
          ]
        }
      ]
    }
  ]
}
```

### Supported Elements

- `heading1`, `heading2`, `heading3` - Headings
- `paragraph` - Text paragraphs
- `container` - Layout containers
- `image` - Images (add support coming soon)
- `video` - Videos (add support coming soon)

### Supported Styles

- **Layout**: `flexDirection`, `justifyContent`, `alignItems`, `display`
- **Spacing**: `padding`, `margin` (and variants)
- **Colors**: `backgroundColor`, `color`
- **Typography**: `fontSize`, `fontFamily`, `fontWeight`, `textAlign`
- **Effects**: `backgroundLinearGradient`, `textShadow`

## Viewing Stories

### In Browser

Navigate to: `/story?id=your-story-name`

Example: `/story?id=arcadescript-demo`

### Controls

- **Arrow Right / Space**: Next page
- **Arrow Left**: Previous page
- **Pause Button**: Pause/resume auto-advance
- **Escape / Close**: Exit story

## Auto-Advance

Pages can auto-advance after a specified time:

```json
{
  "annotation": "Page 1",
  "autoAdvanceAfter": 5,  // seconds
  "layers": [...]
}
```

Default: 5 seconds

## Best Practices

1. **Keep it simple**: 5-10 pages maximum for mobile
2. **Readable text**: Use fontSize >= 24 for body text
3. **Contrast**: Ensure text is readable on backgrounds
4. **Consistent theme**: Use the same color palette throughout
5. **Test**: Validate with `story-json-validate` before deploying

## Export Options (Future)

- **Video**: Convert to MP4 using story-json-to-video
- **AMP Story**: Export to AMP Story format
- **PDF**: Convert to presentation PDF
- **PPTX**: Export to PowerPoint

## Resources

- [Story-JSON Specification](https://github.com/micnews/story-json)
- [Story-JSON Examples](https://github.com/micnews/story-json/tree/master/examples)
- [AMP Stories](https://amp.dev/documentation/guides-and-tutorials/start/visual_story/)
