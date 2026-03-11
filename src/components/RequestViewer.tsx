'use client';

import React from 'react';
import { Tabs, TabsList, TabsTrigger, TabsContent, Label } from '@will-and/design-system';

interface RequestViewerProps {
    data: {
        url: string;
        method: string;
        body?: any;
        headers?: Record<string, string>;
    } | null;
}

export const RequestViewer: React.FC<RequestViewerProps> = ({ data }) => {
    if (!data) return <pre className="mt-1 p-3 bg-muted rounded-md text-xs border">// No request sent yet</pre>;

    const generateCurl = () => {
        let curl = `curl -X ${data.method} "${data.url}"`;
        if (data.headers) {
            Object.entries(data.headers).forEach(([key, value]) => {
                curl += ` \\\n  -H "${key}: ${value}"`;
            });
        }
        if (data.body) {
            curl += ` \\\n  -d '${JSON.stringify(data.body, null, 2)}'`;
        }
        return curl;
    };

    const generateAxios = () => {
        const config = {
            method: data.method.toLowerCase(),
            url: data.url,
            headers: data.headers || { 'Content-Type': 'application/json' },
            data: data.body,
        };

        return `import axios from 'axios';\n\nconst sendRequest = async () => {\n  try {\n    const response = await axios(${JSON.stringify(config, null, 2)});\n    console.log(response.data);\n  } catch (error) {\n    console.error(error);\n  }\n};`;
    };

    return (
        <div className="space-y-2">
            <Label internalClassName="text-xs uppercase text-muted-foreground">Outgoing Request</Label>
            <Tabs defaultValue="json">
                <TabsList>
                    <TabsTrigger value="json">JSON</TabsTrigger>
                    <TabsTrigger value="curl">cURL</TabsTrigger>
                    <TabsTrigger value="axios">Axios</TabsTrigger>
                </TabsList>
                <TabsContent value="json">
                    <pre className="p-3 bg-muted rounded-md text-xs overflow-auto max-h-48 border font-mono">
                        {JSON.stringify(data, null, 2)}
                    </pre>
                </TabsContent>
                <TabsContent value="curl">
                    <pre className="p-3 bg-muted rounded-md text-xs overflow-auto max-h-48 border font-mono whitespace-pre-wrap">
                        {generateCurl()}
                    </pre>
                </TabsContent>
                <TabsContent value="axios">
                    <pre className="p-3 bg-muted rounded-md text-xs overflow-auto max-h-48 border font-mono">
                        {generateAxios()}
                    </pre>
                </TabsContent>
            </Tabs>
        </div>
    );
};
