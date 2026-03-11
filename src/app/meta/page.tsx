'use client';

import React, { useState, useEffect } from 'react';
import {
    Card,
    CardHeader,
    CardTitle,
    CardDescription,
    CardContent,
    Input,
    Button,
    Label,
    Textarea,
} from '@will-and/design-system';

export default function MetaPage() {
    const [recipientId, setRecipientId] = useState('');
    const [message, setMessage] = useState('');
    const [loading, setLoading] = useState(false);
    const [response, setResponse] = useState<any>(null);
    const [outgoing, setOutgoing] = useState<any>(null);

    const handleSend = async () => {
        const keys = JSON.parse(localStorage.getItem('api_tester_keys') || '{}');
        if (!keys.metaToken) {
            alert('Please set Meta Page Access Token in Settings first.');
            return;
        }

        setLoading(true);
        const url = `https://graph.facebook.com/v19.0/me/messages?access_token=${keys.metaToken}`;
        const payload = {
            recipient: { id: recipientId },
            message: { text: message },
        };

        setOutgoing({ url, method: 'POST', body: payload });

        try {
            const res = await fetch('/api/proxy', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    url,
                    method: 'POST',
                    body: payload,
                }),
            });

            const data = await res.json();
            setResponse({ status: res.status, statusText: res.statusText, data });
        } catch (err: any) {
            setResponse({ error: err.message });
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="space-y-6">
            <h1 className="text-3xl font-bold">Meta (Instagram) Send API</h1>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <Card>
                    <CardHeader>
                        <CardTitle>Request Parameters</CardTitle>
                        <CardDescription>Simulate sending an Instagram message.</CardDescription>
                    </CardHeader>
                    <CardContent internalClassName="space-y-4">
                        <div className="space-y-2">
                            <Label htmlFor="recipientId">Instagram User ID</Label>
                            <Input
                                id="recipientId"
                                placeholder="123456789..."
                                value={recipientId}
                                onChange={(e) => setRecipientId(e.target.value)}
                            />
                        </div>
                        <div className="space-y-2">
                            <Label htmlFor="message">Message Text</Label>
                            <Textarea
                                id="message"
                                placeholder="Hello from API Tester!"
                                value={message}
                                onChange={(e) => setMessage(e.target.value)}
                            />
                        </div>
                        <Button
                            onClick={handleSend}
                            loading={loading}
                            internalClassName="w-full"
                        >
                            Send Message
                        </Button>
                    </CardContent>
                </Card>

                <Card>
                    <CardHeader>
                        <CardTitle>Live Output</CardTitle>
                    </CardHeader>
                    <CardContent internalClassName="space-y-4">
                        <div>
                            <Label className="text-xs uppercase text-muted-foreground">Outgoing Request</Label>
                            <pre className="mt-1 p-3 bg-muted rounded-md text-xs overflow-auto max-h-48">
                                {outgoing ? JSON.stringify(outgoing, null, 2) : '// No request sent yet'}
                            </pre>
                        </div>
                        <div>
                            <Label className="text-xs uppercase text-muted-foreground">Incoming Response</Label>
                            <pre className="mt-1 p-3 bg-muted rounded-md text-xs overflow-auto max-h-64 font-mono">
                                {response ? (
                                    <>
                                        <div className={response.status >= 400 ? 'text-destructive' : 'text-primary'}>
                                            Status: {response.status} {response.statusText}
                                        </div>
                                        {JSON.stringify(response.data, null, 2)}
                                    </>
                                ) : (
                                    '// Response will appear here'
                                )}
                            </pre>
                        </div>
                    </CardContent>
                </Card>
            </div>
        </div>
    );
}
