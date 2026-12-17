import { useCallback, useEffect, useRef, useState } from 'react'
import ChatIcon, { CloseIcon, SendIcon } from './ChatIcon.jsx'
import BotMessage from './BotMessage.jsx'
import { getDemoReply } from '../data/demoResponses.js'
import './ChatWidget.css'

const WELCOME_MESSAGE = {
  id: 'welcome',
  role: 'bot',
  lines: [
    'Hi there! 👋',
    'I am a demo assistant. Ask me about pricing, features, support, or opening hours.',
  ],
  animate: false,
}

export default function ChatWidget() {
  const [isOpen, setIsOpen] = useState(false)
  const [messages, setMessages] = useState([WELCOME_MESSAGE])
  const [input, setInput] = useState('')
  const [isTyping, setIsTyping] = useState(false)
  const [isBusy, setIsBusy] = useState(false)

  const listRef = useRef(null)
  const inputRef = useRef(null)
  const nextId = useRef(1)
  const replyTimer = useRef(null)

  const scrollToBottom = useCallback((smooth = true) => {
    const list = listRef.current
    if (!list) return
    list.scrollTo({ top: list.scrollHeight, behavior: smooth ? 'smooth' : 'auto' })
  }, [])

  // Keep the newest message in view whenever something is added or the panel opens.
  useEffect(() => {
    scrollToBottom(true)
  }, [messages, isTyping, isOpen, scrollToBottom])

  // Keep the list pinned to the bottom while an answer is being typed.
  const handleTick = useCallback(() => scrollToBottom(false), [scrollToBottom])

  // Called by a bot message when its animation has finished.
  const handleBotDone = useCallback(() => setIsBusy(false), [])

  // Focus the input when the panel opens.
  useEffect(() => {
    if (!isOpen) return undefined
    const timer = setTimeout(() => inputRef.current?.focus(), 350)
    return () => clearTimeout(timer)
  }, [isOpen])

  // Close the panel with the Escape key.
  useEffect(() => {
    const handleKey = (event) => {
      if (event.key === 'Escape') setIsOpen(false)
    }
    window.addEventListener('keydown', handleKey)
    return () => window.removeEventListener('keydown', handleKey)
  }, [])

  // Clear any pending reply timer when the widget unmounts.
  useEffect(() => () => clearTimeout(replyTimer.current), [])

  const handleSend = (event) => {
    event.preventDefault()
    const text = input.trim()
    if (!text || isBusy) return

    const userMessage = { id: nextId.current++, role: 'user', lines: [text], animate: false }
    setMessages((previous) => [...previous, userMessage])
    setInput('')
    setIsBusy(true)
    setIsTyping(true)

    const reply = getDemoReply(text)
    const thinkingTime = 900 + Math.random() * 600

    replyTimer.current = setTimeout(() => {
      setIsTyping(false)
      const botMessage = { id: nextId.current++, role: 'bot', lines: reply, animate: true }
      setMessages((previous) => [...previous, botMessage])
    }, thinkingTime)
  }

  return (
    <>
      <button
        type="button"
        className="chat-launcher"
        onClick={() => setIsOpen((open) => !open)}
        aria-label={isOpen ? 'Close chat' : 'Open chat'}
        aria-expanded={isOpen}
        aria-controls="chat-panel"
      >
        <span key={isOpen ? 'close' : 'chat'} className="launcher-icon">
          {isOpen ? <CloseIcon size={22} /> : <ChatIcon size={34} />}
        </span>
      </button>

      <section
        id="chat-panel"
        className={`chat-panel ${isOpen ? 'is-open' : ''}`}
        role="dialog"
        aria-label="Chat with demo assistant"
        aria-hidden={!isOpen}
      >
        <header className="chat-header">
          <div className="chat-avatar">
            <ChatIcon size={26} bubbleColor="#800020" dotColor="#ffffff" />
          </div>
          <div className="chat-title">
            <strong>Demo Assistant</strong>
            <span>
              <span className="status-dot" aria-hidden="true" />
              Online
            </span>
          </div>
          <button
            type="button"
            className="chat-close"
            onClick={() => setIsOpen(false)}
            aria-label="Close chat"
          >
            <CloseIcon size={14} />
          </button>
        </header>

        <div className="chat-messages" ref={listRef}>
          {messages.map((message) =>
            message.role === 'user' ? (
              <div key={message.id} className="message user">
                <div className="bubble">{message.lines[0]}</div>
              </div>
            ) : (
              <div key={message.id} className="message bot">
                <div className="bubble">
                  <BotMessage
                    lines={message.lines}
                    animate={message.animate}
                    onTick={handleTick}
                    onDone={handleBotDone}
                  />
                </div>
              </div>
            )
          )}

          {isTyping && (
            <div className="message bot" aria-label="Assistant is typing">
              <div className="bubble typing">
                <span />
                <span />
                <span />
              </div>
            </div>
          )}
        </div>

        <form className="chat-input" onSubmit={handleSend}>
          <input
            ref={inputRef}
            type="text"
            value={input}
            onChange={(event) => setInput(event.target.value)}
            placeholder={isBusy ? 'Please wait for the reply…' : 'Type a message…'}
            maxLength={500}
            aria-label="Message"
            autoComplete="off"
          />
          <button type="submit" disabled={!input.trim() || isBusy} aria-label="Send message">
            <SendIcon />
          </button>
        </form>
      </section>
    </>
  )
}
