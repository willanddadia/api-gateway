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

export default function PayMongoPage() {
    const [paymongoSecretKey, setPaymongoSecretKey] = useState('');
    const [amount, setAmount] = useState('100.00');
    const [method, setMethod] = useState('gcash');
    const [loading, setLoading] = useState(false);
    const [response, setResponse] = useState<any>(null);
    const [outgoing, setOutgoing] = useState<any>(null);

    useEffect(() => {
        const saved = JSON.parse(localStorage.getItem('api_tester_keys') || '{}');
        if (saved.paymongoSecretKey) setPaymongoSecretKey(saved.paymongoSecretKey);
    }, []);

    const saveKey = (key: string, value: string) => {
        const saved = JSON.parse(localStorage.getItem('api_tester_keys') || '{}');
        saved[key] = value;
        localStorage.setItem('api_tester_keys', JSON.stringify(saved));
    };

    const handleCreateSource = async () => {
        if (!paymongoSecretKey) {
            alert('Please set PayMongo Secret Key first.');
            return;
        }

        setLoading(true);
        const baseUrl = 'https://api.paymongo.com/v1/sources';

        // PayMongo amounts are in cents
        const amountInCents = Math.round(parseFloat(amount) * 100);

        const payload = {
            data: {
                attributes: {
                    amount: amountInCents,
                    currency: 'PHP',
                    type: method,
                    redirect: {
                        success: 'https://example.com/success',
                        failed: 'https://example.com/failed',
                    },
                },
            },
        };

        const auth = btoa(`${paymongoSecretKey}:`);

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
            <h1 className="text-3xl font-bold text-primary">PayMongo Source API</h1>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-start">
                <div className="space-y-6">
                    <Card>
                        <CardHeader>
                            <CardTitle>PayMongo Credentials</CardTitle>
                            <CardDescription>Enter your PayMongo secret key.</CardDescription>
                        </CardHeader>
                        <CardContent internalClassName="space-y-4">
                            <div className="space-y-2">
                                <Label htmlFor="paymongoSecretKey">Secret Key</Label>
                                <Input
                                    id="paymongoSecretKey"
                                    type="password"
                                    placeholder="sk_test_..."
                                    value={paymongoSecretKey}
                                    onChange={(e) => {
                                        setPaymongoSecretKey(e.target.value);
                                        saveKey('paymongoSecretKey', e.target.value);
                                    }}
                                />
                            </div>
                        </CardContent>
                    </Card>

                    <Card>
                        <CardHeader>
                            <CardTitle>Payment Source</CardTitle>
                            <CardDescription>Create a GCash, Maya, or QR Ph source.</CardDescription>
                        </CardHeader>
                        <CardContent internalClassName="space-y-4">
                            <div className="space-y-2">
                                <Label htmlFor="amount">Amount (PHP)</Label>
                                <Input
                                    id="amount"
                                    type="number"
                                    value={amount}
                                    onChange={(e) => setAmount(e.target.value)}
                                />
                            </div>
                            <div className="space-y-2">
                                <Label>Payment Method</Label>
                                <Select value={method} onValueChange={setMethod}>
                                    <SelectTrigger>
                                        <SelectValue placeholder="Select method" />
                                    </SelectTrigger>
                                    <SelectContent>
                                        <SelectItem value="gcash">GCash</SelectItem>
                                        <SelectItem value="paymaya">Maya</SelectItem>
                                        <SelectItem value="dob_ubp">UnionBank (Direct OTT)</SelectItem>
                                        <SelectItem value="qrph">QR Ph</SelectItem>
                                    </SelectContent>
                                </Select>
                            </div>
                            <Button
                                onClick={handleCreateSource}
                                size="md"
                                internalClassName="w-64 bg-[#10b981] hover:bg-[#059669] text-white border-0 mx-auto"
                            >
                                Create Source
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
