import { Component } from 'react'
import { AlertTriangle, Home, RotateCcw } from 'lucide-react'

export default class ErrorBoundary extends Component {
  constructor(props) {
    super(props)
    this.state = { hasError: false, message: '' }
  }

  static getDerivedStateFromError(error) {
    return {
      hasError: true,
      message: error?.message || 'An unexpected rendering error occurred.',
    }
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen bg-[#080808] text-white flex items-center justify-center p-6">
          <div className="max-w-md w-full bg-[#151515] border border-[#F44336]/40 rounded-3xl p-8 text-center space-y-5">
            <div className="w-14 h-14 rounded-2xl bg-[#F44336]/15 border border-[#F44336]/35 text-[#F44336] flex items-center justify-center mx-auto">
              <AlertTriangle className="w-7 h-7" />
            </div>
            <div>
              <h1 className="font-display text-3xl font-extrabold uppercase text-white">
                Something Went Wrong
              </h1>
              <p className="text-xs text-zinc-400 mt-2 leading-relaxed">{this.state.message}</p>
            </div>
            <div className="flex flex-wrap items-center justify-center gap-3">
              <button
                type="button"
                onClick={() => window.location.reload()}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#C6FF00] text-[#080808] text-xs font-bold uppercase tracking-wider cursor-pointer hover:bg-[#d6ff3d]"
              >
                <RotateCcw className="w-4 h-4" />
                Reload App
              </button>
              <a
                href="/"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#202020] border border-white/12 text-white text-xs font-bold uppercase tracking-wider hover:border-white/25"
              >
                <Home className="w-4 h-4" />
                Home
              </a>
            </div>
          </div>
        </div>
      )
    }

    return this.props.children
  }
}
