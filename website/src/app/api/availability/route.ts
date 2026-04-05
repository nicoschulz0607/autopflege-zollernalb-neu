import { NextRequest, NextResponse } from 'next/server'

const WEBHOOK_AVAILABILITY = 'https://n8n.websight-design.de/webhook/check-availability'

export async function POST(request: NextRequest) {
    try {
        const body = await request.json()

        // Body should now contain { startDate, endDate } from useAvailability hook
        const response = await fetch(WEBHOOK_AVAILABILITY, {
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

        const text = await response.text()

        console.log('[availability] Raw Make response:', text?.slice(0, 300))

        // Make antwortet manchmal mit "Accepted" wenn es async verarbeitet
        // In diesem Fall als Fehler zurückgeben, damit der Hook weiß dass keine Daten da sind
        if (!text || text === 'Accepted') {
            console.warn('[availability] Make responded with "Accepted" (async mode) — no data received')
            return NextResponse.json({ error: 'Make responded asynchronously — no busy data received' }, { status: 202 })
        }

        try {
            const data = JSON.parse(text)
            console.log('[availability] Parsed data keys:', Array.isArray(data) ? `Array[${data.length}]` : Object.keys(data))
            return NextResponse.json(data)
        } catch {
            console.warn('[availability] Make returned non-JSON response:', text)
            return NextResponse.json({ error: 'Invalid JSON from Make', raw: text }, { status: 502 })
        }
    } catch (error) {
        console.error('Availability API error:', error)
        return NextResponse.json(
            { error: 'Verfügbarkeit konnte nicht geprüft werden' },
            { status: 500 }
        )
    }
}
