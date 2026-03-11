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
} from '@will-and/design-system';

export default function SettingsPage() {
    const [keys, setKeys] = useState({
        metaToken: '',
        mayaSecretKey: '',
        mayaPublicKey: '',
        paymongoSecretKey: '',
    });

    useEffect(() => {
        const saved = localStorage.getItem('api_tester_keys');
        if (saved) {
            setKeys(JSON.parse(saved));
        }
    }, []);

    const handleSave = () => {
        localStorage.setItem('api_tester_keys', JSON.stringify(keys));
        alert('Keys saved to localStorage!');
    };

    return (
        <div className="max-w-2xl mx-auto space-y-6">
            <h1 className="text-3xl font-bold">Settings</h1>
            <p className="text-muted-foreground">
                Enter your API keys here. They will be stored securely in your browser's local storage.
            </p>

            <Card>
                <CardHeader>
                    <CardTitle>API Credentials</CardTitle>
                    <CardDescription>
                        These keys are required to authenticate with the respective service providers.
                    </CardDescription>
                </CardHeader>
                <CardContent internalClassName="space-y-4">
                    <div className="space-y-2">
                        <Label htmlFor="metaToken">Meta (Instagram) Page Access Token</Label>
                        <Input
                            id="metaToken"
                            type="password"
                            placeholder="EAA..."
                            value={keys.metaToken}
                            onChange={(e) => setKeys({ ...keys, metaToken: e.target.value })}
                        />
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                        <div className="space-y-2">
                            <Label htmlFor="mayaPublicKey">Maya Public Key</Label>
                            <Input
                                id="mayaPublicKey"
                                placeholder="pk-..."
                                value={keys.mayaPublicKey}
                                onChange={(e) => setKeys({ ...keys, mayaPublicKey: e.target.value })}
                            />
                        </div>
                        <div className="space-y-2">
                            <Label htmlFor="mayaSecretKey">Maya Secret Key</Label>
                            <Input
                                id="mayaSecretKey"
                                type="password"
                                placeholder="sk-..."
                                value={keys.mayaSecretKey}
                                onChange={(e) => setKeys({ ...keys, mayaSecretKey: e.target.value })}
                            />
                        </div>
                    </div>

                    <div className="space-y-2">
                        <Label htmlFor="paymongoSecretKey">PayMongo Secret Key</Label>
                        <Input
                            id="paymongoSecretKey"
                            type="password"
                            placeholder="sk_test_..."
                            value={keys.paymongoSecretKey}
                            onChange={(e) => setKeys({ ...keys, paymongoSecretKey: e.target.value })}
                        />
                    </div>

                    <Button onClick={handleSave} internalClassName="w-full">
                        Save Keys
                    </Button>
                </CardContent>
            </Card>
        </div>
    );
}
