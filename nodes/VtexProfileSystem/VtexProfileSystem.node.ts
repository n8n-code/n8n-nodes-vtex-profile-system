import { NodeConnectionTypes, type INodeType, type INodeTypeDescription } from 'n8n-workflow';
import { profilesDescription } from './resources/profiles';
import { addressesDescription } from './resources/addresses';
import { prospectsDescription } from './resources/prospects';
import { purchaseInformationDescription } from './resources/purchase-information';
import { schemasDescription } from './resources/schemas';

export class VtexProfileSystem implements INodeType {
        description: INodeTypeDescription = {
                displayName: 'Vtex Profile System',
                name: 'N8nDevVtexProfileSystem',
                icon: { light: 'file:./vtex-profile-system.svg', dark: 'file:./vtex-profile-system.dark.svg' },
                group: ['input'],
                version: 1,
                subtitle: '={{\$parameter["operation"] + ": " + \$parameter["resource"]}}',
                description: 'Create and manage shopper profiles.',
                defaults: { name: 'Vtex Profile System' },
                usableAsTool: true,
                inputs: [NodeConnectionTypes.Main],
                outputs: [NodeConnectionTypes.Main],
                credentials: [
                        {
                                name: 'N8nDevVtexProfileSystemApi',
                                required: true,
                        },
                ],
                requestDefaults: {
                        baseURL: '={{\$credentials.url}}',
                        headers: {
                                Accept: 'application/json',
                                'Content-Type': 'application/json',
                        },
                },
                properties: [
		{
			"displayName": "Resource",
			"name": "resource",
			"type": "options",
			"noDataExpression": true,
			"options": [
				{
					"name": "Profiles",
					"value": "Profiles",
					"description": ""
				},
				{
					"name": "Addresses",
					"value": "Addresses",
					"description": ""
				},
				{
					"name": "Prospects",
					"value": "Prospects",
					"description": ""
				},
				{
					"name": "Purchase Information",
					"value": "Purchase Information",
					"description": ""
				},
				{
					"name": "Schemas",
					"value": "Schemas",
					"description": ""
				}
			],
			"default": ""
		},
		...profilesDescription,
		...addressesDescription,
		...prospectsDescription,
		...purchaseInformationDescription,
		...schemasDescription
                ],
        };
}
