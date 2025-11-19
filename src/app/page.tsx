'use client'

import { useState } from 'react'
import { ArrowRight, Apple, Mail, Sparkles, TrendingUp, Target, BarChart3, Calendar, Award, Zap, Shield, Heart } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'

export default function Home() {
  const [step, setStep] = useState<'splash' | 'login' | 'onboarding' | 'goals' | 'data' | 'benefits' | 'plans' | 'dashboard'>('splash')
  const [showBonus, setShowBonus] = useState(false)
  const [bonusActivated, setBonusActivated] = useState(false)
  const [selectedPlan, setSelectedPlan] = useState<'monthly' | 'semester' | 'annual'>('annual')
  const [goal, setGoal] = useState<'lose' | 'maintain' | 'gain'>('lose')
  const [weight, setWeight] = useState(70)
  const [height, setHeight] = useState(170)
  const [age, setAge] = useState(25)

  // Splash Screen
  if (step === 'splash') {
    return (
      <div className="min-h-screen bg-gradient-to-br from-emerald-600 via-teal-600 to-cyan-600 flex flex-col items-center justify-center p-6 text-white">
        <div className="animate-pulse mb-8">
          <div className="w-24 h-24 bg-white/20 backdrop-blur-sm rounded-3xl flex items-center justify-center border-2 border-white/30">
            <Sparkles className="w-12 h-12" />
          </div>
        </div>
        <h1 className="text-5xl font-bold mb-4 text-center">NutriIA</h1>
        <p className="text-xl text-center text-white/90 mb-12 max-w-md">
          Seu coach de nutrição inteligente
        </p>
        <Button 
          onClick={() => setStep('login')}
          size="lg"
          className="bg-white text-emerald-600 hover:bg-white/90 font-semibold px-8 py-6 text-lg rounded-2xl shadow-2xl"
        >
          Começar Agora
          <ArrowRight className="ml-2 w-5 h-5" />
        </Button>
      </div>
    )
  }

  // Login Screen
  if (step === 'login') {
    return (
      <div className="min-h-screen bg-black flex flex-col items-center justify-center p-6 text-white">
        <div className="w-full max-w-md space-y-8">
          <div className="text-center space-y-4">
            <div className="w-16 h-16 bg-gradient-to-br from-emerald-500 to-teal-500 rounded-2xl flex items-center justify-center mx-auto">
              <Sparkles className="w-8 h-8" />
            </div>
            <h1 className="text-3xl font-bold tracking-tight">
              IMPULSIONADO PELA CIÊNCIA,<br />PARECE MÁGICA
            </h1>
          </div>

          <div className="space-y-3">
            <Button 
              onClick={() => setStep('onboarding')}
              className="w-full bg-white text-black hover:bg-gray-100 py-6 text-base font-semibold rounded-xl"
            >
              <Apple className="mr-2 w-5 h-5" />
              Continuar com Apple
            </Button>
            <Button 
              onClick={() => setStep('onboarding')}
              className="w-full bg-gray-800 text-white hover:bg-gray-700 py-6 text-base font-semibold rounded-xl"
            >
              <svg className="mr-2 w-5 h-5" viewBox="0 0 24 24">
                <path fill="currentColor" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
                <path fill="currentColor" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
                <path fill="currentColor" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
                <path fill="currentColor" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
              </svg>
              Continuar com Google
            </Button>
            <Button 
              onClick={() => setStep('onboarding')}
              className="w-full bg-gray-800 text-white hover:bg-gray-700 py-6 text-base font-semibold rounded-xl"
            >
              <Mail className="mr-2 w-5 h-5" />
              Continuar com Email
            </Button>
          </div>

          <p className="text-center text-sm text-gray-400">
            Ao continuar, você concorda com nossos{' '}
            <a href="#" className="underline">Termos de Serviço</a> e{' '}
            <a href="#" className="underline">Política de Privacidade</a>.
          </p>
        </div>
      </div>
    )
  }

  // Onboarding Screen
  if (step === 'onboarding') {
    return (
      <div className="min-h-screen bg-black flex flex-col p-6 text-white">
        <div className="flex-1 flex flex-col justify-center max-w-md mx-auto w-full">
          <h1 className="text-3xl font-bold mb-3">VAMOS COMEÇAR</h1>
          <p className="text-gray-400 mb-8">Seu programa personalizado te aguarda</p>

          <div className="space-y-6">
            <div className="flex gap-4">
              <div className="w-10 h-10 rounded-full bg-white text-black flex items-center justify-center font-bold flex-shrink-0">
                1
              </div>
              <div>
                <h3 className="font-semibold mb-2">Básico</h3>
                <p className="text-sm text-gray-400">
                  Vamos começar aprendendo sobre você e seu metabolismo. Isso nos ajudará a criar um programa personalizado.
                </p>
              </div>
            </div>

            <div className="flex gap-4">
              <div className="w-10 h-10 rounded-full bg-gray-700 text-gray-400 flex items-center justify-center font-bold flex-shrink-0">
                2
              </div>
              <div>
                <h3 className="font-semibold mb-2 text-gray-400">Objetivo</h3>
                <p className="text-sm text-gray-500">
                  Defina sua meta de peso e ritmo preferido.
                </p>
              </div>
            </div>

            <div className="flex gap-4">
              <div className="w-10 h-10 rounded-full bg-gray-700 text-gray-400 flex items-center justify-center font-bold flex-shrink-0">
                3
              </div>
              <div>
                <h3 className="font-semibold mb-2 text-gray-400">Programa</h3>
                <p className="text-sm text-gray-500">
                  Revise e personalize seu programa de nutrição.
                </p>
              </div>
            </div>
          </div>
        </div>

        <Button 
          onClick={() => setStep('goals')}
          className="w-full bg-white text-black hover:bg-gray-100 py-6 text-base font-semibold rounded-xl mt-8"
        >
          Ir para Básico
        </Button>
      </div>
    )
  }

  // Goals Screen
  if (step === 'goals') {
    return (
      <div className="min-h-screen bg-black flex flex-col p-6 text-white">
        <div className="flex-1 flex flex-col justify-center max-w-md mx-auto w-full">
          <h1 className="text-3xl font-bold mb-3">QUAL SEU OBJETIVO?</h1>
          <p className="text-gray-400 mb-8">Escolha o que melhor descreve sua meta</p>

          <div className="space-y-4">
            <Card 
              className={`p-6 cursor-pointer transition-all border-2 ${
                goal === 'lose' 
                  ? 'bg-gradient-to-br from-emerald-600 to-teal-600 border-emerald-400' 
                  : 'bg-gray-900 border-gray-700 hover:border-gray-600'
              }`}
              onClick={() => setGoal('lose')}
            >
              <div className="flex items-center gap-4">
                <TrendingUp className="w-8 h-8" />
                <div>
                  <h3 className="font-semibold text-lg">Perder Peso</h3>
                  <p className="text-sm text-gray-300">Reduzir gordura corporal de forma saudável</p>
                </div>
              </div>
            </Card>

            <Card 
              className={`p-6 cursor-pointer transition-all border-2 ${
                goal === 'maintain' 
                  ? 'bg-gradient-to-br from-emerald-600 to-teal-600 border-emerald-400' 
                  : 'bg-gray-900 border-gray-700 hover:border-gray-600'
              }`}
              onClick={() => setGoal('maintain')}
            >
              <div className="flex items-center gap-4">
                <Target className="w-8 h-8" />
                <div>
                  <h3 className="font-semibold text-lg">Manter Peso</h3>
                  <p className="text-sm text-gray-300">Manter peso atual e melhorar composição</p>
                </div>
              </div>
            </Card>

            <Card 
              className={`p-6 cursor-pointer transition-all border-2 ${
                goal === 'gain' 
                  ? 'bg-gradient-to-br from-emerald-600 to-teal-600 border-emerald-400' 
                  : 'bg-gray-900 border-gray-700 hover:border-gray-600'
              }`}
              onClick={() => setGoal('gain')}
            >
              <div className="flex items-center gap-4">
                <BarChart3 className="w-8 h-8" />
                <div>
                  <h3 className="font-semibold text-lg">Ganhar Peso</h3>
                  <p className="text-sm text-gray-300">Aumentar massa muscular de forma eficiente</p>
                </div>
              </div>
            </Card>
          </div>
        </div>

        <Button 
          onClick={() => setStep('data')}
          className="w-full bg-white text-black hover:bg-gray-100 py-6 text-base font-semibold rounded-xl mt-8"
        >
          Continuar
        </Button>
      </div>
    )
  }

  // Data Collection Screen
  if (step === 'data') {
    return (
      <div className="min-h-screen bg-black flex flex-col p-6 text-white">
        <div className="flex-1 flex flex-col justify-center max-w-md mx-auto w-full">
          <h1 className="text-3xl font-bold mb-3">SEUS DADOS</h1>
          <p className="text-gray-400 mb-8">Precisamos de algumas informações básicas</p>

          <div className="space-y-6">
            <div>
              <label className="block text-sm font-medium mb-3">Peso Atual: {weight} kg</label>
              <input 
                type="range" 
                min="40" 
                max="150" 
                value={weight}
                onChange={(e) => setWeight(Number(e.target.value))}
                className="w-full h-2 bg-gray-700 rounded-lg appearance-none cursor-pointer accent-emerald-500"
              />
            </div>

            <div>
              <label className="block text-sm font-medium mb-3">Altura: {height} cm</label>
              <input 
                type="range" 
                min="140" 
                max="210" 
                value={height}
                onChange={(e) => setHeight(Number(e.target.value))}
                className="w-full h-2 bg-gray-700 rounded-lg appearance-none cursor-pointer accent-emerald-500"
              />
            </div>

            <div>
              <label className="block text-sm font-medium mb-3">Idade: {age} anos</label>
              <input 
                type="range" 
                min="15" 
                max="80" 
                value={age}
                onChange={(e) => setAge(Number(e.target.value))}
                className="w-full h-2 bg-gray-700 rounded-lg appearance-none cursor-pointer accent-emerald-500"
              />
            </div>

            <Card className="bg-gradient-to-br from-emerald-600/20 to-teal-600/20 border-emerald-500/30 p-4">
              <div className="flex items-start gap-3">
                <Sparkles className="w-5 h-5 text-emerald-400 flex-shrink-0 mt-1" />
                <div className="text-sm">
                  <p className="font-semibold text-emerald-400 mb-1">IA Personalizada</p>
                  <p className="text-gray-300">
                    Nosso algoritmo usará esses dados para calcular seu metabolismo e criar um plano personalizado que se adapta às suas necessidades.
                  </p>
                </div>
              </div>
            </Card>
          </div>
        </div>

        <Button 
          onClick={() => setStep('benefits')}
          className="w-full bg-white text-black hover:bg-gray-100 py-6 text-base font-semibold rounded-xl mt-8"
        >
          Continuar
        </Button>
      </div>
    )
  }

  // Benefits Screen (with bonus at the end)
  if (step === 'benefits') {
    return (
      <div className="min-h-screen bg-black text-white overflow-y-auto">
        <div className="max-w-2xl mx-auto p-6 pb-32">
          <div className="text-center mb-12 pt-8">
            <h1 className="text-4xl font-bold mb-4">Por que NutriIA?</h1>
            <p className="text-xl text-gray-400">A ciência da nutrição ao seu alcance</p>
          </div>

          <div className="space-y-6 mb-12">
            <Card className="bg-gray-900 border-gray-800 p-6">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-gradient-to-br from-emerald-500 to-teal-500 rounded-xl flex items-center justify-center flex-shrink-0">
                  <Sparkles className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="font-semibold text-lg mb-2">Algoritmo Inteligente</h3>
                  <p className="text-gray-400">
                    Nossa IA se adapta ao seu metabolismo em tempo real, ajustando suas metas automaticamente para resultados consistentes.
                  </p>
                </div>
              </div>
            </Card>

            <Card className="bg-gray-900 border-gray-800 p-6">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-xl flex items-center justify-center flex-shrink-0">
                  <BarChart3 className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="font-semibold text-lg mb-2">Rastreamento Completo</h3>
                  <p className="text-gray-400">
                    Acompanhe macronutrientes, micronutrientes, calorias e muito mais com o banco de dados mais completo do Brasil.
                  </p>
                </div>
              </div>
            </Card>

            <Card className="bg-gray-900 border-gray-800 p-6">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-gradient-to-br from-purple-500 to-pink-500 rounded-xl flex items-center justify-center flex-shrink-0">
                  <Calendar className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="font-semibold text-lg mb-2">Check-ins Semanais</h3>
                  <p className="text-gray-400">
                    Receba ajustes personalizados toda semana baseados no seu progresso real, não em estimativas genéricas.
                  </p>
                </div>
              </div>
            </Card>

            <Card className="bg-gray-900 border-gray-800 p-6">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-gradient-to-br from-orange-500 to-red-500 rounded-xl flex items-center justify-center flex-shrink-0">
                  <Zap className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="font-semibold text-lg mb-2">Sem Julgamentos</h3>
                  <p className="text-gray-400">
                    Nada de números vermelhos ou avisos. Nossa abordagem é empoderadora e sustentável, não restritiva.
                  </p>
                </div>
              </div>
            </Card>

            <Card className="bg-gray-900 border-gray-800 p-6">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-gradient-to-br from-green-500 to-emerald-500 rounded-xl flex items-center justify-center flex-shrink-0">
                  <Shield className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="font-semibold text-lg mb-2">Baseado em Ciência</h3>
                  <p className="text-gray-400">
                    Cada recurso é fundamentado em pesquisas científicas e validado por nutricionistas brasileiros.
                  </p>
                </div>
              </div>
            </Card>

            <Card className="bg-gray-900 border-gray-800 p-6">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-gradient-to-br from-yellow-500 to-orange-500 rounded-xl flex items-center justify-center flex-shrink-0">
                  <Heart className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="font-semibold text-lg mb-2">Feito para Brasileiros</h3>
                  <p className="text-gray-400">
                    Banco de dados com alimentos brasileiros, receitas locais e suporte em português.
                  </p>
                </div>
              </div>
            </Card>
          </div>

          {/* Bonus Section - Appears after scrolling */}
          <div className="mb-8">
            <Card className="bg-gradient-to-br from-amber-600 to-orange-600 border-amber-400 p-6 relative overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full -mr-16 -mt-16" />
              <div className="absolute bottom-0 left-0 w-24 h-24 bg-white/10 rounded-full -ml-12 -mb-12" />
              
              <div className="relative z-10">
                <div className="flex items-center gap-2 mb-3">
                  <Award className="w-6 h-6" />
                  <Badge className="bg-white text-amber-600 font-bold">BÔNUS EXCLUSIVO</Badge>
                </div>
                <h3 className="font-bold text-2xl mb-3">
                  {bonusActivated ? '🎉 Bônus Ativado!' : 'Ganhe +7 Dias Grátis!'}
                </h3>
                <p className="text-white/90 mb-4">
                  {bonusActivated 
                    ? 'Parabéns! Você ganhou 7 dias extras. Agora são 14 dias de teste grátis!' 
                    : 'Você chegou até aqui! Ative este bônus e ganhe mais 7 dias de teste grátis. Total: 14 dias!'}
                </p>
                {!bonusActivated && (
                  <Button 
                    onClick={() => {
                      setBonusActivated(true)
                      setShowBonus(true)
                    }}
                    className="w-full bg-white text-amber-600 hover:bg-gray-100 font-bold py-3 rounded-xl"
                  >
                    <Award className="mr-2 w-5 h-5" />
                    Ativar Bônus de +7 Dias
                  </Button>
                )}
                {bonusActivated && (
                  <div className="bg-white/20 backdrop-blur-sm rounded-xl p-4 text-center">
                    <p className="font-bold text-lg">14 dias de teste grátis ativados! 🎊</p>
                  </div>
                )}
              </div>
            </Card>
          </div>

          <Button 
            onClick={() => setStep('plans')}
            className="w-full bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-700 hover:to-teal-700 text-white py-6 text-lg font-semibold rounded-xl shadow-lg"
          >
            Ver Planos
            <ArrowRight className="ml-2 w-5 h-5" />
          </Button>
        </div>
      </div>
    )
  }

  // Plans Screen
  if (step === 'plans') {
    const plans = {
      monthly: { price: 'R$ 49,90', period: '/mês', total: 'R$ 49,90', save: null },
      semester: { price: 'R$ 199,90', period: '/semestre', total: 'R$ 33,32/mês', save: '33%' },
      annual: { price: 'R$ 299,90', period: '/ano', total: 'R$ 24,99/mês', save: '50%' }
    }

    return (
      <div className="min-h-screen bg-black text-white overflow-y-auto">
        <div className="max-w-2xl mx-auto p-6 pb-32">
          <div className="text-center mb-8 pt-8">
            <Badge className="bg-emerald-600 text-white mb-4">
              {bonusActivated ? '14 DIAS GRÁTIS' : '7 DIAS GRÁTIS'}
            </Badge>
            <h1 className="text-4xl font-bold mb-3">Escolha Seu Plano</h1>
            <p className="text-xl text-gray-400">
              {bonusActivated 
                ? 'Teste por 14 dias sem compromisso' 
                : 'Teste por 7 dias sem compromisso'}
            </p>
          </div>

          <div className="space-y-4 mb-8">
            {/* Annual Plan - Most Popular */}
            <Card 
              className={`relative cursor-pointer transition-all border-2 ${
                selectedPlan === 'annual'
                  ? 'bg-gradient-to-br from-emerald-600 to-teal-600 border-emerald-400 shadow-2xl scale-105'
                  : 'bg-gray-900 border-gray-700 hover:border-gray-600'
              }`}
              onClick={() => setSelectedPlan('annual')}
            >
              {selectedPlan === 'annual' && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                  <Badge className="bg-amber-500 text-white font-bold px-4 py-1">
                    MAIS POPULAR
                  </Badge>
                </div>
              )}
              <div className="p-6">
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <h3 className="font-bold text-2xl mb-1">Anual</h3>
                    <p className="text-sm opacity-90">Melhor custo-benefício</p>
                  </div>
                  <Badge className="bg-green-500 text-white font-bold">
                    ECONOMIZE 50%
                  </Badge>
                </div>
                <div className="flex items-baseline gap-2 mb-2">
                  <span className="text-4xl font-bold">{plans.annual.price}</span>
                  <span className="text-lg opacity-75">{plans.annual.period}</span>
                </div>
                <p className="text-sm opacity-90">Equivalente a {plans.annual.total}</p>
              </div>
            </Card>

            {/* Semester Plan */}
            <Card 
              className={`cursor-pointer transition-all border-2 ${
                selectedPlan === 'semester'
                  ? 'bg-gradient-to-br from-emerald-600 to-teal-600 border-emerald-400'
                  : 'bg-gray-900 border-gray-700 hover:border-gray-600'
              }`}
              onClick={() => setSelectedPlan('semester')}
            >
              <div className="p-6">
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <h3 className="font-bold text-2xl mb-1">Semestral</h3>
                    <p className="text-sm opacity-90">6 meses de acesso</p>
                  </div>
                  <Badge className="bg-blue-500 text-white font-bold">
                    ECONOMIZE 33%
                  </Badge>
                </div>
                <div className="flex items-baseline gap-2 mb-2">
                  <span className="text-4xl font-bold">{plans.semester.price}</span>
                  <span className="text-lg opacity-75">{plans.semester.period}</span>
                </div>
                <p className="text-sm opacity-90">Equivalente a {plans.semester.total}</p>
              </div>
            </Card>

            {/* Monthly Plan */}
            <Card 
              className={`cursor-pointer transition-all border-2 ${
                selectedPlan === 'monthly'
                  ? 'bg-gradient-to-br from-emerald-600 to-teal-600 border-emerald-400'
                  : 'bg-gray-900 border-gray-700 hover:border-gray-600'
              }`}
              onClick={() => setSelectedPlan('monthly')}
            >
              <div className="p-6">
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <h3 className="font-bold text-2xl mb-1">Mensal</h3>
                    <p className="text-sm opacity-90">Flexibilidade máxima</p>
                  </div>
                </div>
                <div className="flex items-baseline gap-2 mb-2">
                  <span className="text-4xl font-bold">{plans.monthly.price}</span>
                  <span className="text-lg opacity-75">{plans.monthly.period}</span>
                </div>
                <p className="text-sm opacity-90">Cancele quando quiser</p>
              </div>
            </Card>
          </div>

          <div className="space-y-4 mb-8">
            <Card className="bg-gray-900 border-gray-800 p-4">
              <div className="flex items-center gap-3 text-sm">
                <Shield className="w-5 h-5 text-emerald-400 flex-shrink-0" />
                <p className="text-gray-300">
                  <span className="font-semibold text-white">Garantia de satisfação:</span> Cancele a qualquer momento durante o período de teste
                </p>
              </div>
            </Card>

            <div className="text-center text-sm text-gray-400 space-y-2">
              <p>• Renovação automática • Cancele quando quiser</p>
              <p>• Sem taxas ocultas • Suporte em português</p>
            </div>
          </div>

          <Button 
            onClick={() => setStep('dashboard')}
            className="w-full bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-700 hover:to-teal-700 text-white py-6 text-lg font-semibold rounded-xl shadow-lg"
          >
            Iniciar {bonusActivated ? '14' : '7'} Dias Grátis
            <ArrowRight className="ml-2 w-5 h-5" />
          </Button>

          <p className="text-center text-xs text-gray-500 mt-4">
            Ao continuar, você concorda com nossos{' '}
            <a href="#" className="underline">Termos de Uso</a> e{' '}
            <a href="#" className="underline">Política de Privacidade</a>
          </p>
        </div>
      </div>
    )
  }

  // Dashboard (Preview - Theme locked until payment)
  if (step === 'dashboard') {
    return (
      <div className="min-h-screen bg-black text-white">
        {/* Header */}
        <div className="bg-gradient-to-r from-emerald-600 to-teal-600 p-6 pb-8">
          <div className="max-w-2xl mx-auto">
            <div className="flex justify-between items-center mb-6">
              <h1 className="text-2xl font-bold">Olá! 👋</h1>
              <Badge className="bg-white/20 backdrop-blur-sm text-white border-white/30">
                {bonusActivated ? '14' : '7'} dias restantes
              </Badge>
            </div>
            <Card className="bg-white/10 backdrop-blur-sm border-white/20 p-6">
              <div className="flex justify-between items-center mb-4">
                <span className="text-sm font-medium">Calorias Hoje</span>
                <span className="text-sm">1.847 / 2.100 kcal</span>
              </div>
              <div className="w-full bg-white/20 rounded-full h-3 mb-2">
                <div className="bg-white rounded-full h-3" style={{ width: '88%' }} />
              </div>
              <div className="grid grid-cols-3 gap-4 mt-6">
                <div>
                  <div className="text-xs opacity-75 mb-1">Proteína</div>
                  <div className="font-bold">124g</div>
                  <div className="text-xs opacity-75">de 140g</div>
                </div>
                <div>
                  <div className="text-xs opacity-75 mb-1">Carboidratos</div>
                  <div className="font-bold">198g</div>
                  <div className="text-xs opacity-75">de 230g</div>
                </div>
                <div>
                  <div className="text-xs opacity-75 mb-1">Gorduras</div>
                  <div className="font-bold">52g</div>
                  <div className="text-xs opacity-75">de 60g</div>
                </div>
              </div>
            </Card>
          </div>
        </div>

        {/* Content */}
        <div className="max-w-2xl mx-auto p-6 space-y-6">
          <Card className="bg-gray-900 border-gray-800 p-6">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-xl font-bold">Refeições de Hoje</h2>
              <Button size="sm" className="bg-emerald-600 hover:bg-emerald-700">
                + Adicionar
              </Button>
            </div>
            <div className="space-y-3">
              <div className="flex justify-between items-center p-3 bg-gray-800 rounded-lg">
                <div>
                  <p className="font-semibold">Café da Manhã</p>
                  <p className="text-sm text-gray-400">523 kcal</p>
                </div>
                <ArrowRight className="w-5 h-5 text-gray-400" />
              </div>
              <div className="flex justify-between items-center p-3 bg-gray-800 rounded-lg">
                <div>
                  <p className="font-semibold">Almoço</p>
                  <p className="text-sm text-gray-400">847 kcal</p>
                </div>
                <ArrowRight className="w-5 h-5 text-gray-400" />
              </div>
              <div className="flex justify-between items-center p-3 bg-gray-800 rounded-lg">
                <div>
                  <p className="font-semibold">Lanche</p>
                  <p className="text-sm text-gray-400">234 kcal</p>
                </div>
                <ArrowRight className="w-5 h-5 text-gray-400" />
              </div>
            </div>
          </Card>

          <Card className="bg-gradient-to-br from-purple-600/20 to-pink-600/20 border-purple-500/30 p-6">
            <div className="flex items-start gap-3">
              <Sparkles className="w-6 h-6 text-purple-400 flex-shrink-0" />
              <div>
                <h3 className="font-semibold text-lg mb-2">Insight da IA</h3>
                <p className="text-sm text-gray-300 mb-3">
                  Seu metabolismo está {goal === 'lose' ? 'queimando' : goal === 'gain' ? 'construindo' : 'mantendo'} cerca de 2.347 calorias por dia. Continue assim!
                </p>
                <Badge className="bg-purple-500 text-white">
                  Próximo check-in em 4 dias
                </Badge>
              </div>
            </div>
          </Card>

          <Card className="bg-gray-900 border-gray-800 p-6">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center">
                🔒
              </div>
              <div>
                <h3 className="font-semibold">Modo Escuro/Claro</h3>
                <p className="text-sm text-gray-400">Disponível após assinatura</p>
              </div>
            </div>
            <p className="text-sm text-gray-400">
              Complete seu período de teste e assine para desbloquear temas personalizados e muito mais!
            </p>
          </Card>

          <Button 
            onClick={() => setStep('splash')}
            variant="outline"
            className="w-full border-gray-700 text-gray-300 hover:bg-gray-800"
          >
            Voltar ao Início
          </Button>
        </div>
      </div>
    )
  }

  return null
}
