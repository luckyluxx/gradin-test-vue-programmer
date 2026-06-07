interface IMessage {
  id: string
  body: string
  type: 'text' | 'image' | 'video' | 'file' | 'audio'
  time: string // timestamp
  ref: IMessage
  status: 'read' | 'delivered' | 'sent' | 'pending' | 'failed'
  isMe: boolean
}

interface ISender {
  name: string
  id: string
  type: 'whatsapp' | 'instagram' | 'facebook'
  lastMessage: IMessage
}

interface ITimeGroupBubble {
  timegroup: string | null // a timestamp or maybe null
}

export type Sender = ISender
export type TimeGroupBubble = ITimeGroupBubble
export type MessageBubble = IMessage

export type RenderedMessage = (TimeGroupBubble | MessageBubble)[]
