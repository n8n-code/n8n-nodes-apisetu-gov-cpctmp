import type {
        IAuthenticateGeneric,
        Icon,
        ICredentialType,
        INodeProperties,
} from 'n8n-workflow';

export class ApisetuGovCpctmpApi implements ICredentialType {
        name = 'N8nDevApisetuGovCpctmpApi';

        displayName = 'Apisetu Gov Cpctmp API';

        icon: Icon = { light: 'file:../nodes/ApisetuGovCpctmp/apisetu-gov-cpctmp.svg', dark: 'file:../nodes/ApisetuGovCpctmp/apisetu-gov-cpctmp.dark.svg' };

        documentationUrl = '';

        properties: INodeProperties[] = [
          {
                        displayName: 'Base URL',
                        name: 'url',
                        type: 'string',
                        default: 'https://apisetu.gov.in/cpctmp/v3',
                        required: true,
                        placeholder: 'https://apisetu.gov.in/cpctmp/v3',
                        description: 'The base URL of your Apisetu Gov Cpctmp API server',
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
                                'X-APISETU-APIKEY': '={{$credentials.apiKey}}',
                        },
                },
        };


}
