# YouTube Video Short Drama Rotator - Chrome Extension

A simple Chrome extension that lets you rotate YouTube videos with a single click. Perfect for watching short drama videos that were uploaded in landscape but meant to be viewed in portrait.

## Features

- **One-click rotation** — Rotate any YouTube video by 90°, 180°, 270°, or back to 0°
- **Auto-scale** — Video automatically scales to fit the player when rotated
- **Smooth animation** — Clean CSS transition when rotating
- **Non-intrusive** — Small floating button that stays out of your way

## Installation

1. Download or clone this repository
2. Open `chrome://extensions/` in Chrome
3. Enable **Developer mode** (top right toggle)
4. Click **Load unpacked** and select the project folder

## Usage

1. Go to any YouTube video page
2. Click the red **↻** button at the bottom-right corner
3. Each click rotates the video by 90°
4. Click 4 times to return to the original orientation

## Why?

Many short drama videos on YouTube are uploaded in landscape orientation but were originally filmed in portrait. This extension fixes that instantly without any video processing — just a visual rotation on your end. No more tilting your head to watch short dramas!

## Tech

- Manifest V3
- Pure JavaScript, no dependencies
- Content script injection on `youtube.com`
