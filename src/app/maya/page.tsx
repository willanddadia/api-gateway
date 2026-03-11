'use client';

import React, { useState } from 'react';
import {
    Card,
    CardHeader,
    CardTitle,
    CardDescription,
    CardContent,
    Input,
    Button,
    Label,
    Select,
    SelectTrigger,
    SelectValue,
    SelectContent,
    SelectItem,
} from '@will-and/design-system';

export default function MayaPage() {
    const [totalAmount, setTotalAmount] = useState('100.00');
    const [currency, setCurrency] = useState('PHP');
    const [redirectUrl, setRedirectUrl] = useState('https://example.com/success');
    const [loading, setLoading] = useState(false);
    const [response, setResponse] = useState<any>(null);
    const [outgoing, setOutgoing] = useState<any>(null);

    const handleCreateCheckout = async () => {
        const keys = JSON.parse(localStorage.getItem('api_tester_keys') || '{}');
        if (!keys.mayaSecretKey || !keys.mayaPublicKey) {
            alert('Please set Maya Keys in Settings first.');
            return;
        }

        setLoading(true);
        const isSandbox = true; // Defaulting to sandbox for tester
        const baseUrl = isSandbox
            ? 'https://pg-sandbox.paymaya.com/checkout/v1/checkouts'
            : 'https://pg.paymaya.com/checkout/v1/checkouts';

        const payload = {
            totalAmount: {
                value: parseFloat(totalAmount),
                currency,
            },
            redirectUrl: {
                success: redirectUrl,
                failure: redirectUrl,
                cancel: redirectUrl,
            },
            requestReferenceNumber: `REF-${Date.now()}`,
        };

        // For Maya, we use the Public Key for checkouts usually, or Secret Key for some server-side ops.
        // The instructions say "Basic Auth" or "Bearer". Maya typically uses Basic Auth with the key as username.
        const auth = btoa(`${keys.mayaPublicKey}:`);

        setOutgoing({ url: baseUrl, method: 'POST', body: payload, headers: { Authorization: `Basic ${auth}` } });

        try {
            const res = await fetch('/api/proxy', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    url: baseUrl,
                    method: 'POST',
                    headers: {
                        Authorization: `Basic ${auth}`,
                    },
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
            <h1 className="text-3xl font-bold">Maya Checkout API</h1>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <Card>
                    <CardHeader>
                        <CardTitle>Checkout Session</CardTitle>
                        <CardDescription>Create a Maya payment link.</CardDescription>
                    </CardHeader>
                    <CardContent internalClassName="space-y-4">
                        <div className="grid grid-cols-2 gap-4">
                            <div className="space-y-2">
                                <Label htmlFor="amount">Amount</Label>
                                <Input
                                    id="amount"
                                    type="number"
                                    value={totalAmount}
                                    onChange={(e) => setTotalAmount(e.target.value)}
                                />
                            </div>
                            <div className="space-y-2">
                                <Label>Currency</Label>
                                <Select value={currency} onValueChange={setCurrency}>
                                    <SelectTrigger>
                                        <SelectValue placeholder="Select currency" />
                                    </SelectTrigger>
                                    <SelectContent>
                                        <SelectItem value="PHP">PHP</SelectItem>
                                        <SelectItem value="USD">USD</SelectItem>
                                    </SelectContent>
                                </Select>
                            </div>
                        </div>
                        <div className="space-y-2">
                            <Label htmlFor="redirectUrl">Redirect URL</Label>
                            <Input
                                id="redirectUrl"
                                placeholder="https://..."
                                value={redirectUrl}
                                onChange={(e) => setRedirectUrl(e.target.value)}
                            />
                        </div>
                        <Button
                            onClick={handleCreateCheckout}
                            loading={loading}
                            internalClassName="w-full"
                        >
                            Generate Payment Link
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
