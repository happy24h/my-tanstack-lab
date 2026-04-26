import React from 'react'

interface Props {
  children: React.ReactNode
  fallback?: React.ReactNode
}

interface State {
  hasError: boolean
  error: Error | null
}

export class ErrorBoundary extends React.Component<Props, State> {
  constructor(props: Props) {
    super(props)
    this.state = { hasError: false, error: null }
  }

  static getDerivedStateFromError(error: Error): State {
    return { hasError: true, error }
  }

  componentDidCatch(error: Error, errorInfo: React.ErrorInfo) {
    console.error('Error caught by boundary:', error, errorInfo)
  }

  render() {
    if (this.state.hasError) {
      return (
        this.props.fallback || (
          <div
            style={{
              padding: '20px',
              margin: '20px',
              border: '1px solid #fee',
              borderRadius: '8px',
              backgroundColor: '#fef2f2',
              color: '#991b1b',
            }}
          >
            <h2 style={{ margin: '0 0 8px' }}>❌ Có lỗi xảy ra</h2>
            <p style={{ margin: 0, fontSize: '14px' }}>
              {this.state.error?.message || 'Vui lòng thử lại sau'}
            </p>
            <button
              onClick={() => window.location.reload()}
              style={{
                marginTop: '12px',
                padding: '8px 16px',
                backgroundColor: '#dc2626',
                color: 'white',
                border: 'none',
                borderRadius: '4px',
                cursor: 'pointer',
              }}
            >
              Tải lại trang
            </button>
          </div>
        )
      )
    }

    return this.props.children
  }
}
