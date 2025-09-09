# Stories Feature - Instagram Stories Clone

A client-side Instagram Stories feature clone built with Angular 16. This application allows users to post short, ephemeral content that disappears after 24 hours, similar to popular social media platforms like Instagram and WhatsApp.

## 🚀 Features

- **Story Management**: Add, view, and automatically delete stories after 24 hours
- **Image Upload**: Upload images with base64 conversion and size validation
- **Responsive Design**: Works seamlessly on desktop and mobile devices
- **Interactive Navigation**: Swipe gestures, keyboard navigation, and click controls
- **Progress Indicators**: Visual progress bars showing story duration
- **Local Storage**: Client-side storage using localStorage
- **Auto-cleanup**: Automatic removal of expired stories

## 📋 Requirements Met

✅ **Story List**: Horizontal list of stories with a plus button  
✅ **Image Upload**: Click plus button to upload images (converted to base64)  
✅ **Local Storage**: Stories stored in localStorage  
✅ **24-hour Expiry**: Stories automatically removed after 24 hours  
✅ **Swipe Navigation**: Optional swipe through stories  
✅ **Responsive Design**: Mobile and desktop friendly  
✅ **Image Constraints**: Maximum dimensions of 1080px × 1920px  
✅ **Client-side Only**: No backend required  

## 🛠️ Technology Stack

- **Angular 16**: Latest Angular framework with standalone components
- **TypeScript**: Type-safe development
- **SCSS**: Enhanced CSS with variables and mixins
- **RxJS**: Reactive programming for data management
- **HTML5**: Semantic markup and modern features

## 📦 Installation

### Prerequisites

- Node.js (v16 or higher)
- npm or yarn package manager
- Angular CLI

### Setup

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd stories-feature
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Install Angular CLI globally** (if not already installed)
   ```bash
   npm install -g @angular/cli
   ```

4. **Start the development server**
   ```bash
   npm start
   ```

5. **Open your browser**
   Navigate to `http://localhost:4200`

## 🎯 Usage

### Adding Stories

1. Click the **+** button in the story list
2. Select an image file from your device
3. The image will be validated for:
   - File type (must be an image)
   - File size (max 10MB)
   - Dimensions (max 1080px × 1920px)
4. Once validated, the story will be added to your list

### Viewing Stories

1. Click on any story circle to open the story viewer
2. Stories play automatically for 3 seconds each
3. Navigate using:
   - **Click**: Left side (previous) / Right side (next)
   - **Swipe**: Left (next) / Right (previous)
   - **Keyboard**: Arrow keys, Space (play/pause), Escape (close)
   - **Controls**: Use the bottom control buttons

### Story Management

- Stories automatically expire after 24 hours
- Expired stories are automatically removed from storage
- You can see remaining time on each story
- All data is stored locally in your browser

## 🏗️ Project Structure

```
src/
├── app/
│   ├── components/
│   │   ├── story-list/           # Story list component
│   │   │   ├── story-list.component.ts
│   │   │   ├── story-list.component.html
│   │   │   └── story-list.component.scss
│   │   └── story-viewer/         # Story viewer component
│   │       ├── story-viewer.component.ts
│   │       ├── story-viewer.component.html
│   │       └── story-viewer.component.scss
│   ├── models/
│   │   └── story.model.ts        # Story interface and types
│   ├── services/
│   │   └── story-storage.service.ts  # LocalStorage management
│   ├── app.component.ts          # Main app component
│   ├── app.component.html
│   ├── app.component.scss
│   └── app.module.ts
├── styles.scss                   # Global styles
├── index.html
└── main.ts
```

## 🔧 Key Components

### StoryStorageService

Manages all localStorage operations:
- Save/load stories
- Image validation and base64 conversion
- Automatic cleanup of expired stories
- Reactive data management with RxJS

### StoryListComponent

Displays the horizontal story list:
- Plus button for adding new stories
- Story circles with thumbnails
- Time remaining indicators
- File upload handling

### StoryViewerComponent

Full-screen story viewing experience:
- Progress bars for each story
- Touch/swipe gesture support
- Keyboard navigation
- Play/pause controls
- Auto-advance functionality

## 📱 Responsive Design

The application is fully responsive and optimized for:

- **Desktop**: Full-featured experience with hover effects
- **Tablet**: Touch-optimized interface
- **Mobile**: Swipe gestures and mobile-friendly controls

## 🎨 Styling

- Modern gradient backgrounds
- Smooth animations and transitions
- Consistent color scheme
- Mobile-first responsive design
- Accessible color contrasts

## 🔒 Data Privacy

- All data is stored locally in your browser
- No data is sent to external servers
- Stories are automatically deleted after 24 hours
- You can clear all data by clearing your browser's localStorage

## 🚀 Build for Production

```bash
# Build the project
npm run build

# The built files will be in the dist/ directory
```

## 🧪 Testing

```bash
# Run unit tests
npm test

# Run tests in watch mode
npm run test:watch
```

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## 📞 Support

If you have any questions or issues, please:

1. Check the [Issues](https://github.com/your-repo/issues) page
2. Create a new issue with detailed information
3. Follow the project requirements from [roadmap.sh](https://roadmap.sh/projects/stories-feature)

## 🎯 Project Requirements

This project was built according to the specifications from [roadmap.sh - Stories Feature](https://roadmap.sh/projects/stories-feature).

### Original Requirements:
- ✅ List of stories at the top with a plus button
- ✅ Click plus button to upload image (converted to base64)
- ✅ Images stored in localStorage
- ✅ Images removed after 24 hours
- ✅ Optional swipe through stories
- ✅ Responsive design
- ✅ Image dimensions constrained to max 1080px × 1920px
- ✅ Client-side only

---

**Built with ❤️ using Angular 16**
