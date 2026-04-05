import { NextRequest, NextResponse } from 'next/server'

const WEBHOOK_BOOKING = 'https://n8n.websight-design.de/webhook/create-booking'

export async function POST(request: NextRequest) {
    try {
        const body = await request.json()

        const response = await fetch(WEBHOOK_BOOKING, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(body),
        })

        if (!response.ok) {
            return NextResponse.json(
                { error: `Make webhook error: ${response.status}` },
                { status: response.status }
            )
        }

        // Try to parse JSON response
        const text = await response.text()

        if (!text || text === 'Accepted') {
            return NextResponse.json({ success: true })
        }

        try {
            const data = JSON.parse(text)
            return NextResponse.json(data)
        } catch {
            // Make often returns plain text "Accepted" — that's fine
            return NextResponse.json({ success: true })
        }
    } catch (error) {
        console.error('Booking API error:', error)
        return NextResponse.json(
            { error: 'Buchung konnte nicht gesendet werden' },
            { status: 500 }
        )
    }
}
