import React, { useState, useRef, useEffect } from 'react';
import { Camera, RotateCw, Download, Zap } from 'lucide-react';

const RetroCamApp = () => {
  const [activeFilter, setActiveFilter] = useState('none');
  const [stream, setStream] = useState(null);
  const [capturedImage, setCapturedImage] = useState(null);
  const [isFlashing, setIsFlashing] = useState(false);
  const videoRef = useRef(null);
  const canvasRef = useRef(null);

  const filters = [
    {
      id: 'none',
      name: 'Original',
      icon: '📱',
      css: ''
    },
    {
      id: 'kodak',
      name: 'Kodak Jetable',
      icon: '📸',
      year: '2000s',
      css: `
        brightness(1.15)
        contrast(1.3)
        saturate(1.4)
        sepia(0.15)
        hue-rotate(-5deg)
      `
    },
    {
      id: 'fujifilm',
      name: 'Fujifilm QuickSnap',
      icon: '🎆',
      year: '1990s',
      css: `
        brightness(1.2)
        contrast(1.35)
        saturate(1.6)
        sepia(0.1)
        hue-rotate(-8deg)
      `
    },
    {
      id: 'nokia',
      name: 'Nokia N95',
      icon: '📞',
      year: '2006',
      css: `
        brightness(0.9)
        contrast(0.85)
        saturate(0.7)
        blur(0.3px)
        hue-rotate(5deg)
      `
    },
    {
      id: 'razr',
      name: 'Motorola RAZR',
      icon: '💎',
      year: '2004',
      css: `
        brightness(0.85)
        contrast(0.8)
        saturate(0.6)
        blur(0.4px)
        hue-rotate(8deg)
      `
    },
    {
      id: 'blackberry',
      name: 'BlackBerry',
      icon: '⚫',
      year: '2008',
      css: `
        brightness(0.88)
        contrast(0.9)
        saturate(0.65)
        blur(0.25px)
      `
    },
    {
      id: 'iphone4s',
      name: 'iPhone 4S',
      icon: '🍎',
      year: '2011',
      css: `
        brightness(1.05)
        contrast(1.15)
        saturate(1.1)
        sepia(0.05)
        hue-rotate(-2deg)
      `
    },
    {
      id: 'iphone6',
      name: 'iPhone 6',
      icon: '📲',
      year: '2014',
      css: `
        brightness(1.08)
        contrast(1.1)
        saturate(1.15)
        hue-rotate(-1deg)
      `
    },
    {
      id: 'gopro',
      name: 'GoPro Hero',
      icon: '🏂',
      year: '2010',
      css: `
        brightness(1.1)
        contrast(1.25)
        saturate(1.5)
        hue-rotate(-3deg)
      `
    },
    {
      id: 'polaroid',
      name: 'Polaroid',
      icon: '🎞️',
      year: '1970s',
      css: `
        brightness(1.2)
        contrast(0.9)
        saturate(1.5)
        sepia(0.25)
        hue-rotate(-10deg)
      `
    },
    {
      id: 'instax',
      name: 'Instax Mini',
      icon: '💗',
      year: '2000s',
      css: `
        brightness(1.25)
        contrast(0.95)
        saturate(1.55)
        sepia(0.2)
        hue-rotate(-7deg)
      `
    },
    {
      id: 'vhs',
      name: 'VHS Cam',
      icon: '📹',
      year: '1990s',
      css: `
        brightness(1.1)
        contrast(1.4)
        saturate(1.6)
        hue-rotate(3deg)
      `
    },
    {
      id: 'super8',
      name: 'Super 8mm',
      icon: '🎬',
      year: '1960s',
      css: `
        brightness(1.15)
        contrast(1.2)
        saturate(1.3)
        sepia(0.35)
        hue-rotate(-15deg)
      `
    },
    {
      id: 'gameboy',
      name: 'Game Boy Cam',
      icon: '🎮',
      year: '1998',
      css: `
        brightness(1.0)
        contrast(2.0)
        saturate(0)
        blur(0.5px)
      `
    },
    {
      id: 'lomography',
      name: 'Lomography',
      icon: '🌈',
      year: '1990s',
      css: `
        brightness(1.1)
        contrast(1.5)
        saturate(2.0)
        hue-rotate(5deg)
      `
    },
    {
      id: 'holga',
      name: 'Holga',
      icon: '🔮',
      year: '1980s',
      css: `
        brightness(1.2)
        contrast(0.85)
        saturate(1.4)
        sepia(0.3)
        blur(0.6px)
      `
    },
    {
      id: 'webcam2005',
      name: 'Webcam 2005',
      icon: '💻',
      year: '2005',
      css: `
        brightness(0.95)
        contrast(0.8)
        saturate(0.5)
        blur(0.7px)
      `
    },
    {
      id: 'thermal',
      name: 'Thermal Cam',
      icon: '🌡️',
      year: '2010s',
      css: `
        brightness(1.0)
        contrast(1.3)
        saturate(0)
        hue-rotate(180deg)
      `
    },
    {
      id: 'cctv',
      name: 'CCTV',
      icon: '📡',
      year: '2000s',
      css: `
        brightness(0.85)
        contrast(1.1)
        saturate(0)
        blur(0.4px)
      `
    }
  ];

  useEffect(() => {
    startCamera();
    return () => {
      if (stream) {
        stream.getTracks().forEach(track => track.stop());
      }
    };
  }, []);

  const startCamera = async () => {
    try {
      const mediaStream = await navigator.mediaDevices.getUserMedia({
        video: { facingMode: 'environment', width: 1920, height: 1080 }
      });
      setStream(mediaStream);
      if (videoRef.current) {
        videoRef.current.srcObject = mediaStream;
      }
    } catch (err) {
      console.error('Erreur caméra:', err);
    }
  };

  const capturePhoto = () => {
    if (!videoRef.current || !canvasRef.current) return;

    setIsFlashing(true);
    setTimeout(() => setIsFlashing(false), 200);

    const canvas = canvasRef.current;
    const video = videoRef.current;
    
    canvas.width = video.videoWidth;
    canvas.height = video.videoHeight;
    
    const ctx = canvas.getContext('2d');
    ctx.filter = filters.find(f => f.id === activeFilter)?.css || 'none';
    ctx.drawImage(video, 0, 0);
    
    // Add grain effect for vintage filters
    if (activeFilter !== 'none') {
      addGrainEffect(ctx, canvas.width, canvas.height, activeFilter);
    }
    
    // Add vignette for film cameras
    if (['kodak', 'fujifilm', 'polaroid', 'instax', 'holga', 'lomography'].includes(activeFilter)) {
      addVignette(ctx, canvas.width, canvas.height, activeFilter);
    }
    
    // Add scanlines for VHS and video cameras
    if (['vhs', 'super8', 'cctv'].includes(activeFilter)) {
      addScanlines(ctx, canvas.width, canvas.height, activeFilter);
    }
    
    // Add polaroid frame
    if (['polaroid', 'instax'].includes(activeFilter)) {
      addPolaroidFrame(ctx, canvas.width, canvas.height, activeFilter);
    }
    
    // Add pixelation for Game Boy
    if (activeFilter === 'gameboy') {
      addGameBoyEffect(ctx, canvas.width, canvas.height);
    }
    
    // Add light leaks
    if (['lomography', 'holga', 'super8'].includes(activeFilter)) {
      addLightLeak(ctx, canvas.width, canvas.height);
    }
    
    // Add chromatic aberration
    if (['vhs', 'webcam2005'].includes(activeFilter)) {
      addChromaticAberration(ctx, canvas.width, canvas.height);
    }
    
    // Add date stamp
    if (['kodak', 'fujifilm', 'vhs', 'super8'].includes(activeFilter)) {
      addDateStamp(ctx, canvas.width, canvas.height, activeFilter);
    }
    
    const imageData = canvas.toDataURL('image/jpeg', 0.85);
    setCapturedImage(imageData);
  };

  const addGrainEffect = (ctx, width, height, filterId) => {
    const grainIntensityMap = {
      'kodak': 0.12,
      'fujifilm': 0.14,
      'nokia': 0.18,
      'razr': 0.22,
      'blackberry': 0.16,
      'polaroid': 0.15,
      'instax': 0.10,
      'holga': 0.20,
      'super8': 0.25,
      'webcam2005': 0.20,
      'lomography': 0.12,
      'vhs': 0.15,
      'cctv': 0.25
    };
    
    const grainIntensity = grainIntensityMap[filterId] || 0.08;
    const imageData = ctx.getImageData(0, 0, width, height);
    const pixels = imageData.data;
    
    for (let i = 0; i < pixels.length; i += 4) {
      const noise = (Math.random() - 0.5) * grainIntensity * 255;
      pixels[i] += noise;
      pixels[i + 1] += noise;
      pixels[i + 2] += noise;
    }
    
    ctx.putImageData(imageData, 0, 0);
  };

  const addVignette = (ctx, width, height, filterId) => {
    const vignetteStrength = filterId === 'holga' ? 0.7 : filterId === 'lomography' ? 0.4 : 0.5;
    const gradient = ctx.createRadialGradient(
      width / 2, height / 2, 0,
      width / 2, height / 2, Math.max(width, height) * 0.7
    );
    gradient.addColorStop(0, 'rgba(0, 0, 0, 0)');
    gradient.addColorStop(0.7, 'rgba(0, 0, 0, 0)');
    gradient.addColorStop(1, `rgba(0, 0, 0, ${vignetteStrength})`);
    
    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, width, height);
  };

  const addScanlines = (ctx, width, height, filterId) => {
    const lineSpacing = filterId === 'cctv' ? 4 : 6;
    const opacity = filterId === 'cctv' ? 0.2 : 0.15;
    
    ctx.strokeStyle = `rgba(0, 0, 0, ${opacity})`;
    ctx.lineWidth = 2;
    for (let y = 0; y < height; y += lineSpacing) {
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(width, y);
      ctx.stroke();
    }
    
    // Add horizontal distortion for VHS
    if (filterId === 'vhs') {
      const distortY = Math.random() * height;
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.1)';
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.moveTo(0, distortY);
      ctx.lineTo(width, distortY);
      ctx.stroke();
    }
  };

  const addPolaroidFrame = (ctx, width, height, filterId) => {
    const frameWidth = width * 0.08;
    const bottomFrame = filterId === 'instax' ? height * 0.12 : height * 0.15;
    
    // White frame
    ctx.fillStyle = '#f5f5dc';
    ctx.shadowColor = 'rgba(0, 0, 0, 0.3)';
    ctx.shadowBlur = 20;
    
    // Top, left, right borders
    ctx.fillRect(0, 0, width, frameWidth);
    ctx.fillRect(0, 0, frameWidth, height);
    ctx.fillRect(width - frameWidth, 0, frameWidth, height);
    
    // Bottom border (larger)
    ctx.fillRect(0, height - bottomFrame, width, bottomFrame);
    
    ctx.shadowBlur = 0;
  };

  const addGameBoyEffect = (ctx, width, height) => {
    const imageData = ctx.getImageData(0, 0, width, height);
    const pixels = imageData.data;
    
    // Game Boy green palette
    const palette = [
      [15, 56, 15],
      [48, 98, 48],
      [139, 172, 15],
      [155, 188, 15]
    ];
    
    // Reduce resolution
    const pixelSize = 8;
    for (let y = 0; y < height; y += pixelSize) {
      for (let x = 0; x < width; x += pixelSize) {
        const i = (y * width + x) * 4;
        const gray = (pixels[i] + pixels[i + 1] + pixels[i + 2]) / 3;
        const colorIndex = Math.floor((gray / 255) * (palette.length - 1));
        const color = palette[colorIndex];
        
        // Fill pixel block
        for (let py = 0; py < pixelSize && y + py < height; py++) {
          for (let px = 0; px < pixelSize && x + px < width; px++) {
            const pi = ((y + py) * width + (x + px)) * 4;
            pixels[pi] = color[0];
            pixels[pi + 1] = color[1];
            pixels[pi + 2] = color[2];
          }
        }
      }
    }
    
    ctx.putImageData(imageData, 0, 0);
  };

  const addLightLeak = (ctx, width, height) => {
    const leakCount = Math.floor(Math.random() * 2) + 1;
    
    for (let i = 0; i < leakCount; i++) {
      const x = Math.random() * width;
      const y = Math.random() * height;
      const size = Math.random() * Math.max(width, height) * 0.4 + 200;
      
      const gradient = ctx.createRadialGradient(x, y, 0, x, y, size);
      const colors = [
        `rgba(255, 200, 100, ${Math.random() * 0.3})`,
        `rgba(255, 150, 150, ${Math.random() * 0.2})`,
        `rgba(200, 150, 255, ${Math.random() * 0.25})`
      ];
      const randomColor = colors[Math.floor(Math.random() * colors.length)];
      
      gradient.addColorStop(0, randomColor);
      gradient.addColorStop(1, 'rgba(255, 255, 255, 0)');
      
      ctx.globalCompositeOperation = 'screen';
      ctx.fillStyle = gradient;
      ctx.fillRect(0, 0, width, height);
      ctx.globalCompositeOperation = 'source-over';
    }
  };

  const addChromaticAberration = (ctx, width, height) => {
    const imageData = ctx.getImageData(0, 0, width, height);
    const newImageData = ctx.createImageData(width, height);
    const pixels = imageData.data;
    const newPixels = newImageData.data;
    
    const offset = 3;
    
    for (let i = 0; i < pixels.length; i += 4) {
      const pixelIndex = i / 4;
      const x = pixelIndex % width;
      const y = Math.floor(pixelIndex / width);
      
      // Red channel shifted right
      const redIndex = (y * width + Math.min(x + offset, width - 1)) * 4;
      // Blue channel shifted left  
      const blueIndex = (y * width + Math.max(x - offset, 0)) * 4;
      
      newPixels[i] = pixels[redIndex];
      newPixels[i + 1] = pixels[i + 1];
      newPixels[i + 2] = pixels[blueIndex + 2];
      newPixels[i + 3] = pixels[i + 3];
    }
    
    ctx.putImageData(newImageData, 0, 0);
  };

  const addDateStamp = (ctx, width, height, filterId) => {
    const now = new Date();
    const dateFormats = {
      'kodak': `${now.getDate().toString().padStart(2, '0')}/${(now.getMonth() + 1).toString().padStart(2, '0')}/${now.getFullYear().toString().slice(-2)}`,
      'fujifilm': `${now.getFullYear()}.${(now.getMonth() + 1).toString().padStart(2, '0')}.${now.getDate().toString().padStart(2, '0')}`,
      'vhs': `${now.getFullYear()}-${(now.getMonth() + 1).toString().padStart(2, '0')}-${now.getDate().toString().padStart(2, '0')} ${now.getHours()}:${now.getMinutes().toString().padStart(2, '0')}`,
      'super8': `${now.getMonth() + 1}/${now.getDate()}/${now.getFullYear().toString().slice(-2)}`
    };
    
    const dateText = dateFormats[filterId];
    const fontSize = Math.floor(height * 0.025);
    
    ctx.font = `bold ${fontSize}px "Courier New", monospace`;
    ctx.fillStyle = 'rgba(255, 165, 0, 0.9)';
    ctx.strokeStyle = 'rgba(0, 0, 0, 0.7)';
    ctx.lineWidth = 3;
    
    const padding = fontSize;
    const x = width - ctx.measureText(dateText).width - padding;
    const y = height - padding;
    
    ctx.strokeText(dateText, x, y);
    ctx.fillText(dateText, x, y);
  };

  const downloadImage = () => {
    if (!capturedImage) return;
    const link = document.createElement('a');
    link.download = `retrocam-${activeFilter}-${Date.now()}.jpg`;
    link.href = capturedImage;
    link.click();
  };

  const resetCapture = () => {
    setCapturedImage(null);
  };

  return (
    <div className="retro-cam-app">
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Righteous&family=Space+Mono:wght@400;700&display=swap');
        
        * {
          margin: 0;
          padding: 0;
          box-sizing: border-box;
          -webkit-tap-highlight-color: transparent;
        }

        body {
          overflow: hidden;
          font-family: 'Space Mono', monospace;
          background: #000;
        }

        .retro-cam-app {
          width: 100vw;
          height: 100vh;
          background: linear-gradient(135deg, #0a0a0a 0%, #1a1a1a 100%);
          display: flex;
          flex-direction: column;
          position: relative;
          overflow: hidden;
        }

        .app-header {
          background: rgba(0, 0, 0, 0.9);
          backdrop-filter: blur(20px);
          padding: 12px 20px;
          border-bottom: 2px solid #ff3366;
          box-shadow: 0 4px 20px rgba(255, 51, 102, 0.3);
          z-index: 10;
        }

        .app-title {
          font-family: 'Righteous', cursive;
          font-size: 24px;
          background: linear-gradient(135deg, #ff3366, #ffcc00, #00ff88);
          -webkit-background-clip: text;
          background-clip: text;
          -webkit-text-fill-color: transparent;
          text-transform: uppercase;
          letter-spacing: 2px;
          text-align: center;
          animation: glow 2s ease-in-out infinite;
        }

        @keyframes glow {
          0%, 100% { filter: brightness(1); }
          50% { filter: brightness(1.3); }
        }

        .camera-container {
          flex: 1;
          position: relative;
          display: flex;
          align-items: center;
          justify-content: center;
          overflow: hidden;
          background: #000;
        }

        .video-wrapper {
          position: relative;
          width: 100%;
          height: 100%;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        video, .captured-preview {
          width: 100%;
          height: 100%;
          object-fit: cover;
          transform: scaleX(-1);
        }

        .captured-preview {
          position: absolute;
          top: 0;
          left: 0;
        }

        .filter-overlay {
          pointer-events: none;
          position: absolute;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
          z-index: 2;
        }

        .flash-overlay {
          position: absolute;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
          background: white;
          opacity: 0;
          pointer-events: none;
          z-index: 5;
          transition: opacity 0.2s;
        }

        .flash-overlay.active {
          opacity: 0.9;
        }

        .filter-label {
          position: absolute;
          top: 20px;
          left: 50%;
          transform: translateX(-50%);
          background: rgba(0, 0, 0, 0.8);
          backdrop-filter: blur(10px);
          padding: 8px 20px;
          border-radius: 20px;
          border: 2px solid #ff3366;
          z-index: 3;
          animation: slideDown 0.3s ease-out;
        }

        @keyframes slideDown {
          from {
            transform: translateX(-50%) translateY(-20px);
            opacity: 0;
          }
          to {
            transform: translateX(-50%) translateY(0);
            opacity: 1;
          }
        }

        .filter-name {
          font-size: 16px;
          font-weight: bold;
          color: #ff3366;
          margin-bottom: 2px;
        }

        .filter-year {
          font-size: 11px;
          color: #00ff88;
          text-transform: uppercase;
          letter-spacing: 1px;
        }

        .filters-scroll {
          background: rgba(0, 0, 0, 0.95);
          padding: 16px 0;
          overflow-x: auto;
          overflow-y: hidden;
          white-space: nowrap;
          -webkit-overflow-scrolling: touch;
          scrollbar-width: none;
          border-top: 2px solid #ff3366;
        }

        .filters-scroll::-webkit-scrollbar {
          display: none;
        }

        .filters-container {
          display: inline-flex;
          gap: 12px;
          padding: 0 20px;
        }

        .filter-btn {
          background: rgba(255, 255, 255, 0.05);
          border: 2px solid rgba(255, 51, 102, 0.3);
          border-radius: 16px;
          padding: 12px 16px;
          cursor: pointer;
          transition: all 0.3s cubic-bezier(0.34, 1.56, 0.64, 1);
          flex-shrink: 0;
          min-width: 90px;
          position: relative;
          overflow: hidden;
        }

        .filter-btn::before {
          content: '';
          position: absolute;
          top: 0;
          left: -100%;
          width: 100%;
          height: 100%;
          background: linear-gradient(90deg, transparent, rgba(255, 51, 102, 0.3), transparent);
          transition: left 0.5s;
        }

        .filter-btn:hover::before {
          left: 100%;
        }

        .filter-btn.active {
          background: rgba(255, 51, 102, 0.2);
          border-color: #ff3366;
          transform: scale(1.05);
          box-shadow: 0 0 20px rgba(255, 51, 102, 0.5);
        }

        .filter-icon {
          font-size: 32px;
          display: block;
          margin-bottom: 6px;
          filter: grayscale(1);
          transition: filter 0.3s;
        }

        .filter-btn.active .filter-icon {
          filter: grayscale(0);
        }

        .filter-text {
          font-size: 11px;
          color: #999;
          font-weight: bold;
          transition: color 0.3s;
          text-transform: uppercase;
          letter-spacing: 0.5px;
        }

        .filter-btn.active .filter-text {
          color: #ff3366;
        }

        .controls {
          background: rgba(0, 0, 0, 0.95);
          padding: 24px 20px;
          display: flex;
          justify-content: space-around;
          align-items: center;
          gap: 20px;
          border-top: 2px solid #ff3366;
        }

        .control-btn {
          background: rgba(255, 255, 255, 0.05);
          border: 2px solid rgba(255, 51, 102, 0.5);
          border-radius: 50%;
          width: 64px;
          height: 64px;
          display: flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
          transition: all 0.3s cubic-bezier(0.34, 1.56, 0.64, 1);
          color: #ff3366;
        }

        .control-btn:active {
          transform: scale(0.9);
        }

        .control-btn:hover {
          background: rgba(255, 51, 102, 0.2);
          box-shadow: 0 0 30px rgba(255, 51, 102, 0.6);
          border-color: #ff3366;
        }

        .capture-btn {
          width: 80px;
          height: 80px;
          background: linear-gradient(135deg, #ff3366, #ff6699);
          border: 4px solid #fff;
          box-shadow: 0 0 0 4px rgba(255, 51, 102, 0.3),
                      0 8px 30px rgba(255, 51, 102, 0.6);
          position: relative;
          overflow: hidden;
        }

        .capture-btn::before {
          content: '';
          position: absolute;
          top: 50%;
          left: 50%;
          width: 0;
          height: 0;
          background: rgba(255, 255, 255, 0.5);
          border-radius: 50%;
          transform: translate(-50%, -50%);
          transition: width 0.3s, height 0.3s;
        }

        .capture-btn:active::before {
          width: 100%;
          height: 100%;
        }

        .capture-btn:hover {
          background: linear-gradient(135deg, #ff6699, #ff3366);
          transform: scale(1.05);
        }

        canvas {
          display: none;
        }

        .back-btn {
          position: absolute;
          top: 20px;
          left: 20px;
          background: rgba(0, 0, 0, 0.8);
          backdrop-filter: blur(10px);
          border: 2px solid #ff3366;
          border-radius: 50%;
          width: 44px;
          height: 44px;
          display: flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
          z-index: 4;
          color: #ff3366;
          font-size: 24px;
          transition: all 0.3s;
        }

        .back-btn:hover {
          background: rgba(255, 51, 102, 0.2);
          transform: scale(1.1);
        }

        @media (max-width: 768px) {
          .app-title {
            font-size: 20px;
          }
          
          .filter-btn {
            min-width: 80px;
            padding: 10px 12px;
          }
          
          .filter-icon {
            font-size: 28px;
          }
        }
      `}</style>

      <div className="app-header">
        <div className="app-title">
          <Zap size={20} style={{ display: 'inline', marginRight: '8px', verticalAlign: 'middle' }} />
          RetroCam
        </div>
      </div>

      <div className="camera-container">
        <div className="video-wrapper">
          <video
            ref={videoRef}
            autoPlay
            playsInline
            muted
            style={{
              filter: filters.find(f => f.id === activeFilter)?.css || 'none'
            }}
          />
          
          {capturedImage && (
            <>
              <img
                src={capturedImage}
                alt="Captured"
                className="captured-preview"
              />
              <button className="back-btn" onClick={resetCapture}>
                ×
              </button>
            </>
          )}

          <div className={`flash-overlay ${isFlashing ? 'active' : ''}`} />

          {activeFilter !== 'none' && !capturedImage && (
            <div className="filter-label">
              <div className="filter-name">
                {filters.find(f => f.id === activeFilter)?.name}
              </div>
              {filters.find(f => f.id === activeFilter)?.year && (
                <div className="filter-year">
                  {filters.find(f => f.id === activeFilter).year}
                </div>
              )}
            </div>
          )}
        </div>

        <canvas ref={canvasRef} />
      </div>

      {!capturedImage && (
        <div className="filters-scroll">
          <div className="filters-container">
            {filters.map((filter) => (
              <button
                key={filter.id}
                className={`filter-btn ${activeFilter === filter.id ? 'active' : ''}`}
                onClick={() => setActiveFilter(filter.id)}
              >
                <div className="filter-icon">{filter.icon}</div>
                <div className="filter-text">{filter.name}</div>
              </button>
            ))}
          </div>
        </div>
      )}

      <div className="controls">
        {capturedImage ? (
          <>
            <button className="control-btn" onClick={resetCapture}>
              <RotateCw size={28} />
            </button>
            <button className="control-btn capture-btn" onClick={downloadImage}>
              <Download size={32} />
            </button>
            <div style={{ width: '64px' }} />
          </>
        ) : (
          <>
            <div style={{ width: '64px' }} />
            <button className="control-btn capture-btn" onClick={capturePhoto}>
              <Camera size={32} color="white" />
            </button>
            <div style={{ width: '64px' }} />
          </>
        )}
      </div>
    </div>
  );
};

export default RetroCamApp;
