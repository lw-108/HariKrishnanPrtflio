import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

function App() {
  const videoRef = useRef<HTMLVideoElement>(null)
  const containerRef = useRef<HTMLDivElement>(null)
  const leftPanelRef = useRef<HTMLDivElement>(null)
  const rightPanelRef = useRef<HTMLDivElement>(null)
  const floatingElementsRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const video = videoRef.current
    const container = containerRef.current
    const leftPanel = leftPanelRef.current
    const rightPanel = rightPanelRef.current
    const floatingElements = floatingElementsRef.current

    if (!video || !container || !leftPanel || !rightPanel || !floatingElements) return

    // Set up scroll-based video playback
    const handleScroll = () => {
      const scrollHeight = container.scrollHeight - window.innerHeight
      const scrollProgress = window.scrollY / scrollHeight
      const videoDuration = video.duration || 1

      if (videoDuration) {
        video.currentTime = scrollProgress * videoDuration
      }
    }

    // Ensure video is ready
    video.addEventListener('loadedmetadata', () => {
      video.pause()
      window.addEventListener('scroll', handleScroll)
    })

    // Initial scroll handling
    if (video.readyState >= 1) {
      video.pause()
      window.addEventListener('scroll', handleScroll)
    }

    // GSAP Animations
    // Left panel 3D rotation
    gsap.fromTo(leftPanel, 
      { rotationY: -45, x: -100, opacity: 0 },
      { 
        rotationY: 0, 
        x: 0, 
        opacity: 1, 
        duration: 1.5, 
        ease: 'power3.out',
        scrollTrigger: {
          trigger: container,
          start: 'top top',
          end: '+=500',
          scrub: 1
        }
      }
    )

    // Right panel 3D rotation
    gsap.fromTo(rightPanel,
      { rotationY: 45, x: 100, opacity: 0 },
      { 
        rotationY: 0, 
        x: 0, 
        opacity: 1, 
        duration: 1.5, 
        ease: 'power3.out',
        scrollTrigger: {
          trigger: container,
          start: 'top top',
          end: '+=500',
          scrub: 1
        }
      }
    )

    // Floating elements animation
    gsap.to('.floating-cube', {
      rotationX: 360,
      rotationY: 360,
      duration: 20,
      repeat: -1,
      ease: 'none'
    })

    gsap.to('.floating-sphere', {
      y: -30,
      duration: 3,
      repeat: -1,
      yoyo: true,
      ease: 'power1.inOut'
    })

    // Parallax effect on floating elements
    gsap.to(floatingElements, {
      y: -200,
      rotation: 5,
      scrollTrigger: {
        trigger: container,
        start: 'top top',
        end: 'bottom bottom',
        scrub: 1
      }
    })

    // Neon glow pulsing
    gsap.to('.neon-glow', {
      boxShadow: '0 0 30px rgba(0, 255, 255, 0.8), 0 0 60px rgba(0, 255, 255, 0.4)',
      duration: 2,
      repeat: -1,
      yoyo: true,
      ease: 'power1.inOut'
    })

    return () => {
      window.removeEventListener('scroll', handleScroll)
      ScrollTrigger.getAll().forEach(trigger => trigger.kill())
    }
  }, [])

  return (
    <div ref={containerRef} className="relative min-h-screen overflow-hidden bg-black">
      {/* Sticky Background Video */}
      <div className="sticky top-0 w-full h-screen">
        <video
          ref={videoRef}
          className="w-full h-full object-cover"
          muted
          playsInline
          src="https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260508_215831_c6a8989c-d716-4d8d-8745-e972a2eec711.mp4"
        />
        {/* Video overlay for depth */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/30 via-transparent to-black/50"></div>
      </div>

      {/* 3D Floating Elements */}
      <div ref={floatingElementsRef} className="fixed inset-0 pointer-events-none z-0">
        {/* Floating Cube */}
        <div className="floating-cube absolute top-20 left-20 w-20 h-20 border-2 border-cyan-400/50 neon-glow" style={{
          transformStyle: 'preserve-3d',
          transform: 'rotateX(45deg) rotateY(45deg)'
        }}>
          <div className="absolute inset-0 bg-cyan-400/10 backdrop-blur-sm"></div>
        </div>

        {/* Floating Sphere */}
        <div className="floating-sphere absolute top-40 right-32 w-16 h-16 rounded-full border-2 border-purple-400/50 neon-glow bg-purple-400/10 backdrop-blur-sm"></div>

        {/* Floating Pyramid */}
        <div className="absolute bottom-40 left-40 w-0 h-0 border-l-[40px] border-r-[40px] border-b-[70px] border-l-transparent border-r-transparent border-b-green-400/50 neon-glow" style={{
          filter: 'drop-shadow(0 0 20px rgba(74, 222, 128, 0.5))'
        }}></div>

        {/* Additional geometric shapes */}
        <div className="absolute top-1/3 right-20 w-12 h-12 border-2 border-orange-400/50 rotate-45 neon-glow bg-orange-400/10 backdrop-blur-sm"></div>
        <div className="absolute bottom-1/4 right-1/3 w-8 h-8 rounded-full border-2 border-pink-400/50 neon-glow bg-pink-400/10 backdrop-blur-sm"></div>
      </div>

      {/* 3D Side Panels */}
      <div className="relative z-10 perspective-1000">
        {/* Left Panel */}
        <div ref={leftPanelRef} className="fixed left-6 top-1/2 -translate-y-1/2 flex flex-col gap-6" style={{
          transformStyle: 'preserve-3d',
          transform: 'rotateY(-5deg)'
        }}>
          {['ABOUT', 'PROJECTS', 'SKILLS', 'CONTACT'].map((item, index) => (
            <div key={item} className="group relative">
              <div className="absolute -left-4 top-1/2 -translate-y-1/2 w-1 h-12 bg-gradient-to-b from-cyan-400 to-blue-600 opacity-0 group-hover:opacity-100 transition-all duration-300 group-hover:h-16"></div>
              <div className="relative pl-8 py-3">
                <span className="text-cyan-400/80 text-[10px] font-mono tracking-[0.3em] group-hover:text-cyan-400 transition-colors duration-300">
                  0{index + 1}
                </span>
                <h3 className="text-white text-sm font-light tracking-widest mt-1 group-hover:tracking-[0.2em] transition-all duration-300">
                  {item}
                </h3>
                <div className="absolute bottom-0 left-8 w-0 h-px bg-gradient-to-r from-cyan-400 to-transparent group-hover:w-full transition-all duration-500"></div>
              </div>
            </div>
          ))}
        </div>

        {/* Right Panel */}
        <div ref={rightPanelRef} className="fixed right-6 top-1/2 -translate-y-1/2 flex flex-col gap-6 items-end" style={{
          transformStyle: 'preserve-3d',
          transform: 'rotateY(5deg)'
        }}>
          {['ROBOTICS', 'AI/ML', 'CAD', 'SYSTEMS'].map((item, index) => (
            <div key={item} className="group relative">
              <div className="absolute -right-4 top-1/2 -translate-y-1/2 w-1 h-12 bg-gradient-to-b from-purple-400 to-pink-600 opacity-0 group-hover:opacity-100 transition-all duration-300 group-hover:h-16"></div>
              <div className="relative pr-8 py-3 text-right">
                <span className="text-purple-400/80 text-[10px] font-mono tracking-[0.3em] group-hover:text-purple-400 transition-colors duration-300">
                  0{index + 1}
                </span>
                <h3 className="text-white text-sm font-light tracking-widest mt-1 group-hover:tracking-[0.2em] transition-all duration-300">
                  {item}
                </h3>
                <div className="absolute bottom-0 right-8 w-0 h-px bg-gradient-to-l from-purple-400 to-transparent group-hover:w-full transition-all duration-500"></div>
              </div>
            </div>
          ))}
        </div>

        {/* Center Scroll Indicator */}
        <div className="fixed bottom-12 left-1/2 -translate-x-1/2 flex flex-col items-center gap-3">
          <div className="relative">
            <div className="w-8 h-12 border-2 border-cyan-400/50 rounded-full flex justify-center p-1 neon-glow">
              <div className="w-1 h-3 bg-cyan-400 rounded-full animate-bounce"></div>
            </div>
            <div className="absolute inset-0 w-8 h-12 border-2 border-cyan-400/30 rounded-full animate-ping"></div>
          </div>
          <span className="text-cyan-400/60 text-[10px] font-mono tracking-[0.4em]">SCROLL</span>
        </div>

        {/* Top Status Bar */}
        <div className="fixed top-6 left-1/2 -translate-x-1/2 flex items-center gap-8 px-8 py-3 bg-black/30 backdrop-blur-md rounded-full border border-white/10">
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 rounded-full bg-green-400 animate-pulse"></div>
            <span className="text-green-400/80 text-[10px] font-mono tracking-wider">SYSTEM ONLINE</span>
          </div>
          <div className="w-px h-4 bg-white/20"></div>
          <div className="text-white/60 text-[10px] font-mono tracking-wider">
            ROBOTIC ENGINEER
          </div>
          <div className="w-px h-4 bg-white/20"></div>
          <div className="text-cyan-400/80 text-[10px] font-mono tracking-wider">
            PORTFOLIO v2.0
          </div>
        </div>
      </div>

      {/* Extra scroll height for video playback */}
      <div className="h-[400vh]"></div>
    </div>
  )
}

export default App
