import type { INodeProperties } from 'n8n-workflow';

export const schemasDescription: INodeProperties[] = [
                {
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Schemas"
					]
				}
			},
			"options": [
				{
					"name": "Create Or Update Profile Schema",
					"value": "Create Or Update Profile Schema",
					"action": "Create or update profile schema",
					"description": "Creates or updates profile schema.\n\r\n\r> Each account has one profile schema. Updating it with this request will substitute the previous version.\n\r\n\r> Learn more about the [Profile System](https://developers.vtex.com/vtex-rest-api/docs/profile-system) and its other API endpoints.",
					"routing": {
						"request": {
							"method": "PUT",
							"url": "=/api/storage/profile-system/profiles/schema"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "PUT /api/storage/profile-system/profiles/schema",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Schemas"
					],
					"operation": [
						"Create Or Update Profile Schema"
					]
				}
			}
		},
		{
			"displayName": "Content Type",
			"name": "Content-Type",
			"required": true,
			"description": "Type of the content being sent.",
			"default": "application/json",
			"type": "string",
			"routing": {
				"request": {
					"headers": {
						"Content-Type": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Schemas"
					],
					"operation": [
						"Create Or Update Profile Schema"
					]
				}
			}
		},
		{
			"displayName": "Accept",
			"name": "Accept",
			"required": true,
			"description": "HTTP Client Negotiation _Accept_ Header. Indicates the types of responses the client can understand.",
			"default": "application/json",
			"type": "string",
			"routing": {
				"request": {
					"headers": {
						"Accept": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Schemas"
					],
					"operation": [
						"Create Or Update Profile Schema"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Description",
			"name": "description",
			"type": "string",
			"default": "This schema describes a b2c customer profile.",
			"description": "Schema's human readable description.",
			"routing": {
				"send": {
					"property": "description",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Schemas"
					],
					"operation": [
						"Create Or Update Profile Schema"
					]
				}
			}
		},
		{
			"displayName": "Document TTL",
			"name": "documentTTL",
			"type": "number",
			"default": 1825,
			"description": "Document time to live, in days. After this many days from its creation or update, any document cerated from this schema will be deleted.",
			"routing": {
				"send": {
					"property": "documentTTL",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Schemas"
					],
					"operation": [
						"Create Or Update Profile Schema"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Properties",
			"name": "properties",
			"type": "json",
			"default": "{\n  \"{fieldName}\": {\n    \"items\": {\n      \"type\": \"string\"\n    },\n    \"pii\": true,\n    \"sensitive\": true,\n    \"type\": \"string\"\n  }\n}",
			"description": "Object describing each field in your desired schema. In this object, each property is a new object, describing the field according to: `type` (string); `sensitive` (boolean); `pii` (boolean) and; `items.type` (if field is array).",
			"routing": {
				"send": {
					"property": "properties",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Schemas"
					],
					"operation": [
						"Create Or Update Profile Schema"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Required",
			"name": "required",
			"type": "json",
			"default": "[\n  \"firstName\",\n  \"lastName\",\n  \"email\",\n  \"document\",\n  \"documentType\"\n]",
			"description": "Schema required fields.",
			"routing": {
				"send": {
					"property": "required",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Schemas"
					],
					"operation": [
						"Create Or Update Profile Schema"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Title",
			"name": "title",
			"type": "string",
			"default": "Client profile schema",
			"description": "Schema title.",
			"routing": {
				"send": {
					"property": "title",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Schemas"
					],
					"operation": [
						"Create Or Update Profile Schema"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Type",
			"name": "type",
			"type": "string",
			"default": "object",
			"description": "Schema type.",
			"routing": {
				"send": {
					"property": "type",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Schemas"
					],
					"operation": [
						"Create Or Update Profile Schema"
					]
				}
			}
		},
		{
			"displayName": "V Indexed",
			"name": "v-indexed",
			"type": "json",
			"default": "[\n  \"email\",\n  \"document\"\n]",
			"description": "",
			"routing": {
				"send": {
					"property": "v-indexed",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Schemas"
					],
					"operation": [
						"Create Or Update Profile Schema"
					]
				}
			}
		},
		{
			"displayName": "V Unique",
			"name": "v-unique",
			"type": "json",
			"default": "[\n  \"email\",\n  \"document\"\n]",
			"description": "",
			"routing": {
				"send": {
					"property": "v-unique",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Schemas"
					],
					"operation": [
						"Create Or Update Profile Schema"
					]
				}
			}
		},
		{
			"displayName": "Version",
			"name": "version",
			"type": "number",
			"default": 1,
			"description": "Schema version.",
			"routing": {
				"send": {
					"property": "version",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Schemas"
					],
					"operation": [
						"Create Or Update Profile Schema"
					]
				}
			}
		},
		{
			"displayName": "X VTEX API App Key (Header)",
			"name": "security_appkey",
			"type": "string",
			"default": "",
			"description": "API key for appKey (header: X-VTEX-API-AppKey)",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"X-VTEX-API-AppKey": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Schemas"
					],
					"operation": [
						"Create Or Update Profile Schema"
					]
				}
			}
		},
		{
			"displayName": "X VTEX API App Token (Header)",
			"name": "security_apptoken",
			"type": "string",
			"default": "",
			"description": "API key for appToken (header: X-VTEX-API-AppToken)",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"X-VTEX-API-AppToken": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Schemas"
					],
					"operation": [
						"Create Or Update Profile Schema"
					]
				}
			}
		},
];
