#!/bin/bash
# Audio Transcription Script using Whisper
# Usage: ./transcribe.sh <audio_file> [language] [output_dir]

AUDIO_FILE=$1
LANGUAGE=${2:-Chinese}
OUTPUT_DIR=${3:-/data/user/work}

if [ -z "$AUDIO_FILE" ]; then
    echo "Usage: ./transcribe.sh <audio_file> [language] [output_dir]"
    echo "Example: ./transcribe.sh podcast.wav Chinese /data/user/work"
    exit 1
fi

if [ ! -f "$AUDIO_FILE" ]; then
    echo "Error: Audio file not found: $AUDIO_FILE"
    exit 1
fi

echo "Transcribing audio file: $AUDIO_FILE"
echo "Language: $LANGUAGE"
echo "Output directory: $OUTPUT_DIR"

# Run Whisper
whisper "$AUDIO_FILE" --model base --language "$LANGUAGE" --output_format txt --output_dir "$OUTPUT_DIR"

echo "Transcription complete!"
echo "Output file: ${OUTPUT_DIR}/$(basename "$AUDIO_FILE" | sed 's/\.[^.]*$/.txt/')"
