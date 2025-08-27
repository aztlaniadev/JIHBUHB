'use client'

import { useState, useEffect } from 'react'
import { Button } from '@/components/ui/button'
import { Play, Pause, ChevronRight } from 'lucide-react'
import { cn } from '@/lib/utils'

export function HeroSection() {
  const [currentVideoIndex, setCurrentVideoIndex] = useState(0)
  const [isPlaying, setIsPlaying] = useState(true)
  const [isLoading, setIsLoading] = useState(true)

  // Vídeos de background (conforme documentação)
  const videos = [
    {
      src: '/videos/coders-discussing.mp4',
      title: 'Desenvolvedores Colaborando',
      description: 'Discussões técnicas e colaboração'
    },
    {
      src: '/videos/generation.mp4', 
      title: 'Geração de Código',
      description: 'Criação e inovação em código'
    },
    {
      src: '/videos/source-code.mp4',
      title: 'Código Fonte',
      description: 'Programação e desenvolvimento'
    }
  ]

  const AUTO_SWITCH_INTERVAL = 15000 // 15 segundos

  // Alternância automática de vídeos
  useEffect(() => {
    if (!isPlaying) return

    const interval = setInterval(() => {
      setCurrentVideoIndex((prev) => (prev + 1) % videos.length)
    }, AUTO_SWITCH_INTERVAL)

    return () => clearInterval(interval)
  }, [isPlaying, videos.length])

  // Simular carregamento
  useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), 2000)
    return () => clearTimeout(timer)
  }, [])

  const handleVideoChange = (index: number) => {
    setCurrentVideoIndex(index)
  }

  const togglePlayPause = () => {
    setIsPlaying(!isPlaying)
  }

  const currentVideo = videos[currentVideoIndex]

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Video Background Placeholder */}
      <div className="absolute inset-0 bg-gradient-to-br from-primary via-primary-dark to-secondary">
        {/* Placeholder para vídeo de background */}
        <div className="absolute inset-0 bg-black/20" />
        
        {/* Simulação de vídeo */}
        <div className="absolute inset-0 bg-gradient-to-r from-blue-600/30 via-purple-600/30 to-blue-800/30 animate-pulse-subtle" />
      </div>

      {/* Video Controls */}
      <div className="absolute top-4 right-4 z-20">
        <div className="video-background-controls rounded-lg p-3">
          <div className="flex items-center space-x-3">
            {/* Play/Pause Button */}
            <button
              onClick={togglePlayPause}
              className="flex items-center justify-center w-8 h-8 rounded-full bg-white/20 hover:bg-white/30 transition-colors"
              aria-label={isPlaying ? 'Pausar vídeo' : 'Reproduzir vídeo'}
            >
              {isLoading ? (
                <div className="video-loading w-4 h-4" />
              ) : isPlaying ? (
                <Pause className="w-4 h-4 text-white" />
              ) : (
                <Play className="w-4 h-4 text-white ml-0.5" />
              )}
            </button>

            {/* Video Indicators */}
            <div className="flex space-x-2">
              {videos.map((_, index) => (
                <button
                  key={index}
                  onClick={() => handleVideoChange(index)}
                  className={cn(
                    'video-indicator',
                    index === currentVideoIndex ? 'active' : 'inactive'
                  )}
                  aria-label={`Vídeo ${index + 1}`}
                />
              ))}
            </div>
          </div>

          {/* Video Title */}
          <div className="mt-2 text-xs text-white/80">
            {currentVideo.title}
          </div>
        </div>
      </div>

      {/* Content Overlay */}
      <div className="video-backdrop absolute inset-0 z-10" />

      {/* Main Content */}
      <div className="relative z-20 text-center text-white px-6 max-w-4xl mx-auto">
        <div className="video-fade-in">
          {/* Main Heading */}
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold mb-6 video-text-shadow">
            <span className="bg-gradient-to-r from-white to-white/80 bg-clip-text text-transparent">
              Acode Lab
            </span>
          </h1>

          {/* Subtitle */}
          <p className="text-xl md:text-2xl mb-4 video-text-shadow opacity-90">
            Plataforma de Desenvolvimento Colaborativo
          </p>

          {/* Description */}
          <p className="text-lg md:text-xl mb-8 max-w-2xl mx-auto video-text-shadow opacity-80">
            Conecte-se com desenvolvedores, compartilhe conhecimento no fórum Q&A, 
            encontre projetos freelancer e construa sua rede profissional.
          </p>

          {/* Feature Tags */}
          <div className="flex flex-wrap justify-center gap-3 mb-12">
            {['Fórum Q&A', 'Rede Social', 'Marketplace'].map((feature) => (
              <span
                key={feature}
                className="px-4 py-2 bg-white/10 backdrop-blur-sm rounded-full text-sm font-medium border border-white/20"
              >
                {feature}
              </span>
            ))}
          </div>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" className="bg-white text-primary hover:bg-white/90 font-semibold">
              Começar Agora
              <ChevronRight className="ml-2 h-4 w-4" />
            </Button>
            <Button size="lg" variant="outline" className="border-white/30 text-white hover:bg-white/10">
              Explorar Fórum
            </Button>
          </div>

          {/* Stats */}
          <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-8 max-w-2xl mx-auto">
            {[
              { label: 'Desenvolvedores', value: '50k+' },
              { label: 'Perguntas', value: '100k+' },
              { label: 'Projetos', value: '5k+' },
              { label: 'Respostas', value: '300k+' },
            ].map((stat) => (
              <div key={stat.label} className="text-center">
                <div className="text-2xl md:text-3xl font-bold video-text-shadow">
                  {stat.value}
                </div>
                <div className="text-sm opacity-80 video-text-shadow">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 z-20">
        <div className="animate-bounce">
          <ChevronRight className="w-6 h-6 text-white/60 rotate-90" />
        </div>
      </div>
    </section>
  )
}