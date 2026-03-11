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
import { RequestViewer } from '@/components/RequestViewer';

export default function MetaPage() {
    const [metaToken, setMetaToken] = useState('');
    const [recipientId, setRecipientId] = useState('');
    const [message, setMessage] = useState('');
    const [loading, setLoading] = useState(false);
    const [response, setResponse] = useState<any>(null);
    const [outgoing, setOutgoing] = useState<any>(null);

    useEffect(() => {
        const saved = JSON.parse(localStorage.getItem('api_tester_keys') || '{}');
        if (saved.metaToken) setMetaToken(saved.metaToken);
    }, []);

    const saveKey = (key: string, value: string) => {
        const saved = JSON.parse(localStorage.getItem('api_tester_keys') || '{}');
        saved[key] = value;
        localStorage.setItem('api_tester_keys', JSON.stringify(saved));
    };

    const handleSend = async () => {
        if (!metaToken) {
            alert('Please set Meta Page Access Token first.');
            return;
        }

        setLoading(true);
        const url = `https://graph.facebook.com/v19.0/me/messages?access_token=${metaToken}`;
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
            <h1 className="text-3xl font-bold text-primary">Meta (Instagram) Send API</h1>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-start">
                <div className="space-y-6">
                    <Card>
                        <CardHeader>
                            <CardTitle>Meta Credentials</CardTitle>
                            <CardDescription>Set your Page Access Token here.</CardDescription>
                        </CardHeader>
                        <CardContent internalClassName="space-y-4">
                            <div className="space-y-2">
                                <Label htmlFor="metaToken">Page Access Token</Label>
                                <Input
                                    id="metaToken"
                                    type="password"
                                    placeholder="EAA..."
                                    value={metaToken}
                                    onChange={(e) => {
                                        setMetaToken(e.target.value);
                                        saveKey('metaToken', e.target.value);
                                    }}
                                />
                            </div>
                        </CardContent>
                    </Card>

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
                                size="md"
                                internalClassName="w-64 bg-[#10b981] hover:bg-[#059669] text-white border-0 mx-auto"
                            >
                                Send Message
                            </Button>
                        </CardContent>
                    </Card>
                </div>

                <Card internalClassName="h-full">
                    <CardHeader>
                        <CardTitle>Live Output</CardTitle>
                    </CardHeader>
                    <CardContent internalClassName="space-y-4">
                        <RequestViewer data={outgoing} />
                        <div>
                            <Label internalClassName="text-xs uppercase text-muted-foreground">Incoming Response</Label>
                            <pre className="mt-1 p-3 bg-muted rounded-md text-xs overflow-auto max-h-[500px] font-mono border">
                                {response ? (
                                    <>
                                        <div className={response.status >= 400 ? 'text-destructive font-bold' : 'text-primary font-bold'}>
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
