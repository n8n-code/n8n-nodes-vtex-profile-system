import type { INodeProperties } from 'n8n-workflow';

export const purchaseInformationDescription: INodeProperties[] = [
                {
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Purchase Information"
					]
				}
			},
			"options": [
				{
					"name": "Delete Purchase Information",
					"value": "Delete Purchase Information",
					"action": "Delete purchase information",
					"description": "Deletes purchase informaiton by `profileId`.\n\r\n\r> Learn more about the [Profile System](https://developers.vtex.com/vtex-rest-api/docs/profile-system) and its other API endpoints.",
					"routing": {
						"request": {
							"method": "DELETE",
							"url": "=/api/storage/profile-system/profiles/{{$parameter[\"profileId\"]}}/purchase-info"
						}
					}
				},
				{
					"name": "Get Purchase Information",
					"value": "Get Purchase Information",
					"action": "Get purchase information",
					"description": "Retrieves purchase information of a given client, by its `profileId`.\n\r\n\r> For security and privacy reasons, this request returns masked data. For unmasked information, see Get unmasked purchase information.\n\r\n\r> Learn more about the [Profile System](https://developers.vtex.com/vtex-rest-api/docs/profile-system) and its other API endpoints.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/api/storage/profile-system/profiles/{{$parameter[\"profileId\"]}}/purchase-info"
						}
					}
				},
				{
					"name": "Update Purchase Information",
					"value": "Update Purchase Information",
					"action": "Update purchase information",
					"description": "Updates one or more fields of existing purchase information for a given client profile.\n\r\n\r> Learn more about the [Profile System](https://developers.vtex.com/vtex-rest-api/docs/profile-system) and its other API endpoints.",
					"routing": {
						"request": {
							"method": "PATCH",
							"url": "=/api/storage/profile-system/profiles/{{$parameter[\"profileId\"]}}/purchase-info"
						}
					}
				},
				{
					"name": "Create Purchase Information",
					"value": "Create Purchase Information",
					"action": "Create purchase information",
					"description": "Creates purchase information for a given client profile.\n\r\n\r> Learn more about the [Profile System](https://developers.vtex.com/vtex-rest-api/docs/profile-system) and its other API endpoints.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/api/storage/profile-system/profiles/{{$parameter[\"profileId\"]}}/purchase-info"
						}
					}
				},
				{
					"name": "Get Unmasked Purchase Information",
					"value": "Get Unmasked Purchase Information",
					"action": "Get unmasked purchase information",
					"description": "Retrieves unmasked purchase information of a given client, by its `profileId`.\n\r\n\r> Learn more about the [Profile System](https://developers.vtex.com/vtex-rest-api/docs/profile-system) and its other API endpoints.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/api/storage/profile-system/profiles/{{$parameter[\"profileId\"]}}/purchase-info/unmask"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "DELETE /api/storage/profile-system/profiles/{profileId}/purchase-info",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Purchase Information"
					],
					"operation": [
						"Delete Purchase Information"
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
						"Purchase Information"
					],
					"operation": [
						"Delete Purchase Information"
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
						"Purchase Information"
					],
					"operation": [
						"Delete Purchase Information"
					]
				}
			}
		},
		{
			"displayName": "Profile ID",
			"name": "profileId",
			"required": true,
			"description": "ID of the client's profile as returned by the Create profile endpoint's response, in the `id` field. It can also be an `alternativeKey` according to your custom profile schema. In this case, this request should also send the `alternativeKey` parameter.",
			"default": "70caf394-8534-447e-a0ca-1803c669c771",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Purchase Information"
					],
					"operation": [
						"Delete Purchase Information"
					]
				}
			}
		},
		{
			"displayName": "Alternative Key",
			"name": "alternativeKey",
			"description": "The `profileId` path parameter may be substituted by other profile fields in this request. When making this request, send the `alternativeKey` parameter with a value equal to the key of the field you wish to use as `profileId`.\n\r\n\r> Currently, there are two possible values for this parameter: `email` and `document`.",
			"default": "email",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "alternativeKey",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Purchase Information"
					],
					"operation": [
						"Delete Purchase Information"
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
						"Purchase Information"
					],
					"operation": [
						"Delete Purchase Information"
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
						"Purchase Information"
					],
					"operation": [
						"Delete Purchase Information"
					]
				}
			}
		},
		{
			"displayName": "GET /api/storage/profile-system/profiles/{profileId}/purchase-info",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Purchase Information"
					],
					"operation": [
						"Get Purchase Information"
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
						"Purchase Information"
					],
					"operation": [
						"Get Purchase Information"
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
						"Purchase Information"
					],
					"operation": [
						"Get Purchase Information"
					]
				}
			}
		},
		{
			"displayName": "Profile ID",
			"name": "profileId",
			"required": true,
			"description": "ID of the client's profile as returned by the Create profile endpoint's response, in the `id` field. It can also be an `alternativeKey` according to your custom profile schema. In this case, this request should also send the `alternativeKey` parameter.",
			"default": "70caf394-8534-447e-a0ca-1803c669c771",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Purchase Information"
					],
					"operation": [
						"Get Purchase Information"
					]
				}
			}
		},
		{
			"displayName": "Alternative Key",
			"name": "alternativeKey",
			"description": "The `profileId` path parameter may be substituted by other profile fields in this request. When making this request, send the `alternativeKey` parameter with a value equal to the key of the field you wish to use as `profileId`.\n\r\n\r> Currently, there are two possible values for this parameter: `email` and `document`.",
			"default": "email",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "alternativeKey",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Purchase Information"
					],
					"operation": [
						"Get Purchase Information"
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
						"Purchase Information"
					],
					"operation": [
						"Get Purchase Information"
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
						"Purchase Information"
					],
					"operation": [
						"Get Purchase Information"
					]
				}
			}
		},
		{
			"displayName": "PATCH /api/storage/profile-system/profiles/{profileId}/purchase-info",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Purchase Information"
					],
					"operation": [
						"Update Purchase Information"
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
						"Purchase Information"
					],
					"operation": [
						"Update Purchase Information"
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
						"Purchase Information"
					],
					"operation": [
						"Update Purchase Information"
					]
				}
			}
		},
		{
			"displayName": "Profile ID",
			"name": "profileId",
			"required": true,
			"description": "ID of the client's profile as returned by the Create profile endpoint's response, in the `id` field. It can also be an `alternativeKey` according to your custom profile schema. In this case, this request should also send the `alternativeKey` parameter.",
			"default": "70caf394-8534-447e-a0ca-1803c669c771",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Purchase Information"
					],
					"operation": [
						"Update Purchase Information"
					]
				}
			}
		},
		{
			"displayName": "Alternative Key",
			"name": "alternativeKey",
			"description": "The `profileId` path parameter may be substituted by other profile fields in this request. When making this request, send the `alternativeKey` parameter with a value equal to the key of the field you wish to use as `profileId`.\n\r\n\r> Currently, there are two possible values for this parameter: `email` and `document`.",
			"default": "email",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "alternativeKey",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Purchase Information"
					],
					"operation": [
						"Update Purchase Information"
					]
				}
			}
		},
		{
			"displayName": "PATCH /api/storage/profile-system/profiles/{profileId}/purchase-info<br/><br/>There's no body available for request, kindly use HTTP Request node to send body",
			"name": "operation",
			"type": "notice",
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Purchase Information"
					],
					"operation": [
						"Update Purchase Information"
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
						"Purchase Information"
					],
					"operation": [
						"Update Purchase Information"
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
						"Purchase Information"
					],
					"operation": [
						"Update Purchase Information"
					]
				}
			}
		},
		{
			"displayName": "POST /api/storage/profile-system/profiles/{profileId}/purchase-info",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Purchase Information"
					],
					"operation": [
						"Create Purchase Information"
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
						"Purchase Information"
					],
					"operation": [
						"Create Purchase Information"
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
						"Purchase Information"
					],
					"operation": [
						"Create Purchase Information"
					]
				}
			}
		},
		{
			"displayName": "Profile ID",
			"name": "profileId",
			"required": true,
			"description": "ID of the client's profile as returned by the Create profile endpoint's response, in the `id` field. It can also be an `alternativeKey` according to your custom profile schema. In this case, this request should also send the `alternativeKey` parameter.",
			"default": "70caf394-8534-447e-a0ca-1803c669c771",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Purchase Information"
					],
					"operation": [
						"Create Purchase Information"
					]
				}
			}
		},
		{
			"displayName": "Alternative Key",
			"name": "alternativeKey",
			"description": "The `profileId` path parameter may be substituted by other profile fields in this request. When making this request, send the `alternativeKey` parameter with a value equal to the key of the field you wish to use as `profileId`.\n\r\n\r> Currently, there are two possible values for this parameter: `email` and `document`.",
			"default": "email",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "alternativeKey",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Purchase Information"
					],
					"operation": [
						"Create Purchase Information"
					]
				}
			}
		},
		{
			"displayName": "POST /api/storage/profile-system/profiles/{profileId}/purchase-info<br/><br/>There's no body available for request, kindly use HTTP Request node to send body",
			"name": "operation",
			"type": "notice",
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Purchase Information"
					],
					"operation": [
						"Create Purchase Information"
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
						"Purchase Information"
					],
					"operation": [
						"Create Purchase Information"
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
						"Purchase Information"
					],
					"operation": [
						"Create Purchase Information"
					]
				}
			}
		},
		{
			"displayName": "GET /api/storage/profile-system/profiles/{profileId}/purchase-info/unmask",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Purchase Information"
					],
					"operation": [
						"Get Unmasked Purchase Information"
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
						"Purchase Information"
					],
					"operation": [
						"Get Unmasked Purchase Information"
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
						"Purchase Information"
					],
					"operation": [
						"Get Unmasked Purchase Information"
					]
				}
			}
		},
		{
			"displayName": "Profile ID",
			"name": "profileId",
			"required": true,
			"description": "ID of the client's profile as returned by the Create profile endpoint's response, in the `id` field. It can also be an `alternativeKey` according to your custom profile schema. In this case, this request should also send the `alternativeKey` parameter.",
			"default": "70caf394-8534-447e-a0ca-1803c669c771",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Purchase Information"
					],
					"operation": [
						"Get Unmasked Purchase Information"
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
						"Purchase Information"
					],
					"operation": [
						"Get Unmasked Purchase Information"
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
						"Purchase Information"
					],
					"operation": [
						"Get Unmasked Purchase Information"
					]
				}
			}
		},
];
