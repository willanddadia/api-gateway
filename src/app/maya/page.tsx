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
    Select,
    SelectTrigger,
    SelectValue,
    SelectContent,
    SelectItem,
} from '@will-and/design-system';
import { RequestViewer } from '@/components/RequestViewer';

export default function MayaPage() {
    const [mayaPublicKey, setMayaPublicKey] = useState('');
    const [mayaSecretKey, setMayaSecretKey] = useState('');
    const [totalAmount, setTotalAmount] = useState('100.00');
    const [currency, setCurrency] = useState('PHP');
    const [redirectUrl, setRedirectUrl] = useState('https://example.com/success');
    const [loading, setLoading] = useState(false);
    const [response, setResponse] = useState<any>(null);
    const [outgoing, setOutgoing] = useState<any>(null);

    useEffect(() => {
        const saved = JSON.parse(localStorage.getItem('api_tester_keys') || '{}');
        if (saved.mayaPublicKey) setMayaPublicKey(saved.mayaPublicKey);
        if (saved.mayaSecretKey) setMayaSecretKey(saved.mayaSecretKey);
    }, []);

    const saveKey = (key: string, value: string) => {
        const saved = JSON.parse(localStorage.getItem('api_tester_keys') || '{}');
        saved[key] = value;
        localStorage.setItem('api_tester_keys', JSON.stringify(saved));
    };

    const handleCreateCheckout = async () => {
        if (!mayaSecretKey || !mayaPublicKey) {
            alert('Please set Maya Keys first.');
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

        const auth = btoa(`${mayaPublicKey}:`);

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
            <h1 className="text-3xl font-bold text-primary">Maya Checkout API</h1>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-start">
                <div className="space-y-6">
                    <Card>
                        <CardHeader>
                            <CardTitle>Maya Credentials</CardTitle>
                            <CardDescription>Enter your Maya API keys.</CardDescription>
                        </CardHeader>
                        <CardContent internalClassName="space-y-4">
                            <div className="space-y-2">
                                <Label htmlFor="mayaPublicKey">Public Key</Label>
                                <Input
                                    id="mayaPublicKey"
                                    placeholder="pk-..."
                                    value={mayaPublicKey}
                                    onChange={(e) => {
                                        setMayaPublicKey(e.target.value);
                                        saveKey('mayaPublicKey', e.target.value);
                                    }}
                                />
                            </div>
                            <div className="space-y-2">
                                <Label htmlFor="mayaSecretKey">Secret Key</Label>
                                <Input
                                    id="mayaSecretKey"
                                    type="password"
                                    placeholder="sk-..."
                                    value={mayaSecretKey}
                                    onChange={(e) => {
                                        setMayaSecretKey(e.target.value);
                                        saveKey('mayaSecretKey', e.target.value);
                                    }}
                                />
                            </div>
                        </CardContent>
                    </Card>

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
                                size="md"
                                internalClassName="w-64 bg-[#10b981] hover:bg-[#059669] text-white border-0 mx-auto"
                            >
                                Generate Payment Link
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
