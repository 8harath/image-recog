# AI Image Recognition Web Application

A modern, browser-based image recognition application that leverages TensorFlow.js and the MobileNetV2 deep learning model to identify objects in images with high accuracy. Built with Next.js 15 and React 19, this application performs all machine learning inference directly in the browser, requiring no backend infrastructure for model execution.

## Table of Contents

- [Overview](#overview)
- [Key Features](#key-features)
- [Technology Stack](#technology-stack)
- [Architecture](#architecture)
- [Getting Started](#getting-started)
  - [Prerequisites](#prerequisites)
  - [Installation](#installation)
  - [Running the Application](#running-the-application)
- [Usage](#usage)
- [How It Works](#how-it-works)
- [Project Structure](#project-structure)
- [Configuration](#configuration)
- [Model Details](#model-details)
- [Limitations](#limitations)
- [Browser Compatibility](#browser-compatibility)
- [Contributing](#contributing)
- [License](#license)
- [Acknowledgments](#acknowledgments)

## Overview

This image recognition application demonstrates the practical implementation of machine learning in web browsers using TensorFlow.js. It provides an intuitive interface for users to upload images and receive instant predictions about the objects present in those images. The system can recognize over 1,000 different object categories trained on the ImageNet dataset.

**Use Cases:**
- Educational tool for learning about computer vision and deep learning
- Quick object identification for research and development
- Demonstration of client-side machine learning capabilities
- Foundation for building more specialized image recognition systems

## Key Features

### Core Functionality
- **Real-time Image Recognition**: Upload any JPEG or PNG image and receive instant predictions
- **Top-N Predictions**: View up to 10 predictions ranked by confidence score
- **Adjustable Confidence Threshold**: Filter predictions based on confidence levels (1-99%)
- **Processing Metrics**: View detailed information including processing time, image dimensions, and file size

### User Interface
- **Responsive Design**: Fully functional on desktop, tablet, and mobile devices
- **Dark Mode Support**: Automatic theme switching with system preference detection
- **Advanced Mode**: Toggle between simple and advanced recognition settings
- **Image Gallery**: Browse previously processed images with search and filter capabilities
- **Interactive Results**: Visual progress indicators and real-time feedback

### Technical Features
- **Client-Side Processing**: All image processing and ML inference happens in the browser
- **No Data Upload**: Images remain on your device; nothing is sent to external servers
- **Progressive Web App Ready**: Can be extended for offline functionality
- **Optimized Performance**: Leverages WebGL acceleration for fast inference

## Technology Stack

### Frontend Framework
- **Next.js 15.2.4**: React framework with App Router for server-side rendering and routing
- **React 19**: Latest version with improved performance and new features
- **TypeScript 5**: Type-safe development with modern JavaScript features

### Machine Learning
- **TensorFlow.js** (latest): JavaScript library for training and deploying ML models in the browser
- **MobileNetV2**: Lightweight convolutional neural network optimized for mobile and web deployment
- **ImageNet Weights**: Pre-trained on 1.4 million images across 1,000 categories

### UI Components & Styling
- **Tailwind CSS 3.4**: Utility-first CSS framework
- **shadcn/ui**: High-quality accessible React component library
- **Radix UI**: Unstyled, accessible component primitives
- **Lucide React**: Beautiful, consistent icon set
- **next-themes**: Dark mode implementation

### Development Tools
- **PostCSS & Autoprefixer**: CSS processing and vendor prefixing
- **ESLint**: Code linting and quality assurance
- **TypeScript**: Static type checking

## Architecture

### Application Architecture

```
┌─────────────────────────────────────────────────────┐
│                   Browser Client                     │
│                                                      │
│  ┌────────────────────────────────────────────┐    │
│  │          Next.js Application               │    │
│  │                                             │    │
│  │  ┌──────────────┐    ┌──────────────┐     │    │
│  │  │   UI Layer   │    │  Recognition │     │    │
│  │  │  (React 19)  │───▶│   Service    │     │    │
│  │  └──────────────┘    └──────────────┘     │    │
│  │                             │              │    │
│  │                             ▼              │    │
│  │                    ┌──────────────┐        │    │
│  │                    │ TensorFlow.js│        │    │
│  │                    │   (WebGL)    │        │    │
│  │                    └──────────────┘        │    │
│  └────────────────────────────────────────────┘    │
│                                                      │
│  ┌────────────────────────────────────────────┐    │
│  │          Canvas API (Preprocessing)         │    │
│  └────────────────────────────────────────────┘    │
└─────────────────────────────────────────────────────┘
                        │
                        ▼
         ┌──────────────────────────┐
         │  Google Cloud Storage    │
         │  (MobileNetV2 Model)     │
         └──────────────────────────┘
```

### Data Flow

1. **Image Upload**: User selects an image file (JPEG/PNG)
2. **Client-Side Validation**: File type and basic validation performed
3. **Image Preprocessing**:
   - Image loaded into Canvas element
   - Resized to 224×224 pixels
   - Normalized to [0,1] range
   - Converted to tensor format
4. **Model Loading**: MobileNetV2 model loaded from CDN (cached after first load)
5. **Inference**: Forward pass through neural network using WebGL acceleration
6. **Post-Processing**:
   - Extract predictions from output tensor
   - Map to ImageNet class labels
   - Sort by confidence score
   - Filter by confidence threshold
7. **Result Display**: Render predictions with confidence scores in UI

### Component Structure

```
app/
├── page.tsx              # Landing page with feature overview
├── recognize/page.tsx    # Main recognition interface
├── gallery/page.tsx      # Image gallery with filters
├── about/page.tsx        # About page and documentation
└── layout.tsx            # Root layout with theme provider

components/
├── ui/                   # shadcn/ui components
├── navbar.tsx            # Navigation component
├── footer.tsx            # Footer component
├── theme-provider.tsx    # Dark mode context provider
└── mode-toggle.tsx       # Theme switcher

lib/
├── recognition-service.ts    # Core ML inference logic
├── imagenet-classes.ts       # ImageNet class labels (1000 categories)
└── utils.ts                  # Utility functions
```

## Getting Started

### Prerequisites

- **Node.js**: Version 18.17 or higher
- **npm**: Version 9 or higher (or pnpm/yarn)
- **Modern Browser**: Chrome, Firefox, Safari, or Edge with WebGL support

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd image-recog
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Run the development server**
   ```bash
   npm run dev
   ```

4. **Open your browser**
   Navigate to [http://localhost:3000](http://localhost:3000)

### Running the Application

#### Development Mode
```bash
npm run dev
```
Starts the development server with hot-reload at `http://localhost:3000`

#### Production Build
```bash
npm run build
npm start
```
Creates an optimized production build and starts the server

#### Linting
```bash
npm run lint
```
Runs ESLint to check code quality

## Usage

### Basic Usage

1. **Navigate to Recognition Page**: Click "Try It Now" on the homepage or navigate to `/recognize`
2. **Upload an Image**:
   - Click "Select Image" or "Upload Another Image"
   - Choose a JPEG or PNG file from your device
3. **View Results**:
   - Wait for processing (typically 1-3 seconds)
   - Review predictions in the results panel
   - Check the "Details" tab for technical information

### Advanced Features

#### Adjusting Confidence Threshold
1. Enable "Advanced Mode" using the toggle button
2. Use the "Confidence Threshold" slider in the Recognition Settings panel
3. Only predictions above the threshold will be displayed
4. Default: 10% (0.1)

#### Viewing Processing Details
1. After processing an image, click the "Details" tab
2. View metrics including:
   - Model name (MobileNetV2)
   - Processing time in seconds
   - Image dimensions
   - File type and size

#### Browsing Gallery
1. Navigate to the Gallery page
2. Use the search bar to filter by image name or predicted labels
3. Toggle between grid and list view
4. Filter by category (All, Recent, Favorites, Animals, Objects, Scenes)

## How It Works

### Image Recognition Pipeline

#### 1. Image Preprocessing
When you upload an image, the application performs the following preprocessing steps:

```javascript
// Resize image to 224×224 pixels (MobileNetV2 input size)
const canvas = document.createElement('canvas');
canvas.width = 224;
canvas.height = 224;
ctx.drawImage(img, 0, 0, 224, 224);

// Convert to tensor and normalize
const tensor = tf.browser.fromPixels(imageData)
  .toFloat()
  .div(tf.scalar(255))  // Normalize to [0,1]
  .expandDims(0);       // Add batch dimension [1, 224, 224, 3]
```

#### 2. Model Architecture (MobileNetV2)

MobileNetV2 is a lightweight convolutional neural network designed for efficiency:

- **Input**: 224×224×3 RGB image
- **Architecture**:
  - Depthwise separable convolutions
  - Inverted residual blocks
  - Linear bottlenecks
- **Output**: 1000-dimensional probability distribution (ImageNet classes)
- **Parameters**: ~3.5 million
- **Size**: ~14 MB

#### 3. Inference Process

```javascript
// Run forward pass through the network
const predictions = await model.predict(tensor);

// Extract probability scores
const data = await predictions.data();

// Map to class labels and sort by confidence
const results = Array.from(data)
  .map((probability, index) => ({
    className: IMAGENET_CLASSES[index],
    probability
  }))
  .sort((a, b) => b.probability - a.probability)
  .slice(0, 10);  // Top 10 predictions
```

#### 4. Performance Optimization

- **Model Caching**: The model is downloaded once and cached in browser memory
- **WebGL Acceleration**: TensorFlow.js uses WebGL for GPU-accelerated computation
- **Tensor Disposal**: Proper memory management prevents memory leaks
- **Progressive Loading**: UI remains responsive during model loading

### Technical Implementation Details

#### Browser-Based Machine Learning
All computation happens client-side using TensorFlow.js, which provides:
- **WebGL Backend**: Hardware-accelerated tensor operations
- **WASM Backend**: Fallback for devices without WebGL
- **CPU Backend**: Ultimate fallback for compatibility

#### Memory Management
```javascript
// Dispose tensors after use to prevent memory leaks
tensor.dispose();
predictions.dispose();
```

#### Error Handling
The application includes comprehensive error handling for:
- Invalid file types
- Image loading failures
- Model loading failures
- Inference errors
- Browser compatibility issues

## Project Structure

```
image-recog/
├── app/                          # Next.js app directory
│   ├── api/
│   │   └── predict/
│   │       └── route.ts          # Mock API route (for reference)
│   ├── about/
│   │   └── page.tsx              # About page
│   ├── gallery/
│   │   ├── page.tsx              # Gallery page
│   │   └── loading.tsx           # Loading state
│   ├── recognize/
│   │   └── page.tsx              # Main recognition page
│   ├── layout.tsx                # Root layout
│   └── page.tsx                  # Landing page
│
├── components/                   # React components
│   ├── ui/                       # shadcn/ui components
│   │   ├── button.tsx
│   │   ├── card.tsx
│   │   ├── progress.tsx
│   │   ├── slider.tsx
│   │   ├── tabs.tsx
│   │   └── [40+ other components]
│   ├── navbar.tsx                # Navigation bar
│   ├── footer.tsx                # Footer
│   ├── theme-provider.tsx        # Theme context
│   └── mode-toggle.tsx           # Dark mode toggle
│
├── lib/                          # Core libraries
│   ├── recognition-service.ts    # ML inference logic
│   ├── imagenet-classes.ts       # ImageNet labels
│   └── utils.ts                  # Utility functions
│
├── hooks/                        # Custom React hooks
│   ├── use-toast.ts              # Toast notifications
│   └── use-mobile.tsx            # Mobile detection
│
├── styles/                       # Global styles
│   └── globals.css               # Global CSS
│
├── public/                       # Static assets
│   └── [images, icons]
│
├── .vscode/                      # VS Code settings
├── next.config.mjs               # Next.js configuration
├── tailwind.config.ts            # Tailwind configuration
├── tsconfig.json                 # TypeScript configuration
├── postcss.config.mjs            # PostCSS configuration
├── components.json               # shadcn/ui configuration
└── package.json                  # Dependencies
```

## Configuration

### Environment Variables

This application does not require environment variables for basic operation. All configuration is handled through Next.js config files.

### Next.js Configuration

Key settings in `next.config.mjs`:

```javascript
{
  images: {
    unoptimized: true,  // Disable image optimization for static export
  },
  eslint: {
    ignoreDuringBuilds: true,
  },
  typescript: {
    ignoreBuildErrors: true,
  }
}
```

### Tailwind Configuration

Theme customization in `tailwind.config.ts`:
- Custom color schemes
- Typography settings
- Animation configurations
- Responsive breakpoints

## Model Details

### MobileNetV2 Specifications

- **Model Type**: Convolutional Neural Network (CNN)
- **Architecture**: MobileNetV2 with depth multiplier 1.0
- **Input Size**: 224×224×3 (RGB)
- **Output**: 1000 classes (ImageNet)
- **Training Dataset**: ImageNet ILSVRC 2012
  - 1.4 million training images
  - 1,000 object categories
  - 50,000 validation images
- **Top-1 Accuracy**: ~71.8% on ImageNet validation set
- **Top-5 Accuracy**: ~90.6% on ImageNet validation set
- **Model Size**: ~14 MB
- **Inference Time**: 1-3 seconds (varies by device and image size)

### Supported Object Categories

The model can recognize 1,000 different categories including:
- **Animals**: Dogs (120+ breeds), cats, birds, fish, insects
- **Vehicles**: Cars, motorcycles, airplanes, boats
- **Objects**: Furniture, electronics, tools, instruments
- **Nature**: Plants, flowers, landscapes
- **Food & Drink**: Various dishes and beverages
- **Structures**: Buildings, bridges, monuments

Full list available in `lib/imagenet-classes.ts`

## Limitations

### Current Limitations

1. **Single Object Focus**: The model is optimized for images with a single prominent object
2. **ImageNet Bias**: Recognition accuracy limited to ImageNet's 1,000 categories
3. **Browser-Dependent Performance**: Inference speed varies based on device capabilities
4. **Image Quality**: Low-resolution or heavily compressed images may yield poor results
5. **No Object Localization**: The model classifies but doesn't locate objects in the image
6. **Limited Context Understanding**: May misclassify objects in unusual contexts or angles
7. **Gallery Functionality**: Current gallery implementation uses mock data (not persistent)
8. **File Size**: Large images may cause memory issues on low-end devices

### Known Issues

- **Safari on iOS**: WebGL performance may be slower compared to Chrome
- **Memory Usage**: Processing many large images in succession may require page reload
- **Model Loading**: Initial model download (~14 MB) may take time on slow connections
- **Confidence Threshold UI**: Adjusting threshold doesn't re-run inference (filters existing results)

### What This Application Does NOT Do

- **Object Detection**: Does not draw bounding boxes or locate multiple objects
- **Image Segmentation**: Does not separate objects from backgrounds
- **Custom Training**: Cannot be retrained on new categories without modification
- **Video Processing**: Only supports static images
- **Batch Processing**: One image at a time
- **Server-Side Storage**: Images are not saved to any server

## Browser Compatibility

### Recommended Browsers

- **Chrome/Edge**: 90+ (Best performance with WebGL)
- **Firefox**: 88+
- **Safari**: 14+
- **Opera**: 76+

### Required Features

- **WebGL 2.0**: For GPU-accelerated inference
- **ES2017+**: Modern JavaScript features
- **Canvas API**: For image preprocessing
- **FileReader API**: For image upload

### Performance Notes

- **Desktop**: Typical inference time 1-2 seconds
- **Mobile**: Typical inference time 2-4 seconds
- **WebGL Disabled**: Falls back to WASM (slower but functional)

## Contributing

Contributions are welcome! This project can be extended in many ways. See `ENHANCEMENTS.md` for ideas.

### Development Workflow

1. Fork the repository
2. Create a feature branch: `git checkout -b feature/your-feature`
3. Make your changes
4. Test thoroughly across browsers
5. Commit with clear messages: `git commit -m "Add: description"`
6. Push to your fork: `git push origin feature/your-feature`
7. Open a Pull Request

### Code Standards

- TypeScript strict mode
- ESLint configuration compliance
- React best practices
- Accessibility (WCAG 2.1 AA)
- Mobile-first responsive design

## License

This project is provided as-is for educational and demonstration purposes.

### Third-Party Licenses

- **TensorFlow.js**: Apache 2.0 License
- **MobileNetV2**: Apache 2.0 License
- **Next.js**: MIT License
- **React**: MIT License
- **shadcn/ui**: MIT License
- **Radix UI**: MIT License

## Acknowledgments

- **TensorFlow.js Team**: For making ML accessible in browsers
- **Google Research**: For developing and open-sourcing MobileNetV2
- **ImageNet**: For the comprehensive training dataset
- **Next.js Team**: For the excellent React framework
- **shadcn**: For the beautiful UI component library
- **Radix UI**: For accessible component primitives
- **Vercel**: For deployment platform and Next.js development

---

**Built with modern web technologies and machine learning** | [Report Issues](https://github.com/your-repo/issues) | [Request Features](https://github.com/your-repo/issues/new)
