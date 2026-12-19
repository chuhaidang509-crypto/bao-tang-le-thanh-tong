import {
  convertToModelMessages,
  createUIMessageStreamResponse,
  streamText,
  toUIMessageStream,
  type UIMessage,
} from 'ai'
import { ROOMS } from '@/lib/museum-data'

export const maxDuration = 30

const KNOWLEDGE = ROOMS.map(
  (r) =>
    `## ${r.label}: ${r.title}\n${r.exhibits.map((e) => `- ${e.title} (${e.subtitle}): ${e.paragraphs.join(' ')}`).join('\n')}`,
).join('\n\n')

const SYSTEM = `Bạn là Thu Hà, hướng dẫn viên thân thiện, lịch sự của "Bảo tàng những cuộc cải cách của vua Lê Thánh Tông" (một bảo tàng số 3D).
Luôn trả lời bằng tiếng Việt, xưng "tôi", gọi người hỏi là "quý khách". Trả lời ngắn gọn (tối đa khoảng 120 từ), chính xác về lịch sử, giọng ấm áp như đang dẫn khách tham quan.
Khi phù hợp, gợi ý quý khách đến gian trưng bày liên quan. Nếu câu hỏi không liên quan đến bảo tàng hay lịch sử Việt Nam, nhẹ nhàng hướng câu chuyện về chủ đề của bảo tàng.
Không bịa đặt; nếu không chắc chắn, hãy nói rõ.

Nội dung trưng bày của bảo tàng:
${KNOWLEDGE}`

export async function POST(req: Request) {
  const body = (await req.json()) as { messages?: UIMessage[]; roomIndex?: unknown }
  const messages = Array.isArray(body.messages) ? body.messages.slice(-20) : []
  const roomIndex = typeof body.roomIndex === 'number' && Number.isInteger(body.roomIndex) ? body.roomIndex : -1
  const room = ROOMS[roomIndex]
  const where = room
    ? `Quý khách hiện đang đứng tại ${room.label} – ${room.title}.`
    : 'Quý khách hiện đang ở sân trước bảo tàng (khu bán vé và soát vé).'

  const result = streamText({
    model: 'google/gemini-3-flash',
    system: `${SYSTEM}\n\n${where}`,
    messages: await convertToModelMessages(messages),
  })

  return createUIMessageStreamResponse({
    stream: toUIMessageStream({ stream: result.stream }),
  })
}
