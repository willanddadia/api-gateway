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

export default function PayMongoPage() {
    const [amount, setAmount] = useState('100.00');
    const [method, setMethod] = useState('gcash');
    const [loading, setLoading] = useState(false);
    const [response, setResponse] = useState<any>(null);
    const [outgoing, setOutgoing] = useState<any>(null);

    const handleCreateSource = async () => {
        const keys = JSON.parse(localStorage.getItem('api_tester_keys') || '{}');
        if (!keys.paymongoSecretKey) {
            alert('Please set PayMongo Secret Key in Settings first.');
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

        const auth = btoa(`${keys.paymongoSecretKey}:`);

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
            <h1 className="text-3xl font-bold">PayMongo Source API</h1>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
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
                            loading={loading}
                            internalClassName="w-full"
                        >
                            Create Source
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
