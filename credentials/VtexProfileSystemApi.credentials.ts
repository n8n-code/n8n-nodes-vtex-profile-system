import type {
        IAuthenticateGeneric,
        Icon,
        ICredentialType,
        INodeProperties,
} from 'n8n-workflow';

export class VtexProfileSystemApi implements ICredentialType {
        name = 'N8nDevVtexProfileSystemApi';

        displayName = 'Vtex Profile System API';

        icon: Icon = { light: 'file:../nodes/VtexProfileSystem/vtex-profile-system.svg', dark: 'file:../nodes/VtexProfileSystem/vtex-profile-system.dark.svg' };

        documentationUrl = '';

        properties: INodeProperties[] = [
          {
                        displayName: 'Base URL',
                        name: 'url',
                        type: 'string',
                        default: 'https://vtex.local',
                        required: true,
                        placeholder: 'https://vtex.local',
                        description: 'The base URL of your Vtex Profile System API server',
                },
                {
                        displayName: 'API Key',
                        name: 'apiKey',
                        type: 'string',
                        typeOptions: { password: true },
                        default: '',
                        required: false,
                },
        
        ];

  authenticate: IAuthenticateGeneric = {
                type: 'generic',
                properties: {
                        headers: {
                                'X-VTEX-API-AppKey': '={{$credentials.apiKey}}',
                        },
                },
        };


}
