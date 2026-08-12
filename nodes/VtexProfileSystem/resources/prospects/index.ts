import type { INodeProperties } from 'n8n-workflow';

export const prospectsDescription: INodeProperties[] = [
                {
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Prospects"
					]
				}
			},
			"options": [
				{
					"name": "Create Prospect",
					"value": "Create Prospect",
					"action": "Create prospect",
					"description": "Creates new prospect.\n\r\n\r> The `id` field returned by this request is the `prospectId` used to retrieve information on a specific prospect later.\n\r\n\r> Learn more about the [Profile System](https://developers.vtex.com/vtex-rest-api/docs/profile-system) and its other API endpoints.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/api/storage/profile-system/prospects"
						}
					}
				},
				{
					"name": "Delete Prospect",
					"value": "Delete Prospect",
					"action": "Delete prospect",
					"description": "Deletes a prospect by `prospectId`.\n\r\n\r> Learn more about the [Profile System](https://developers.vtex.com/vtex-rest-api/docs/profile-system) and its other API endpoints.",
					"routing": {
						"request": {
							"method": "DELETE",
							"url": "=/api/storage/profile-system/prospects/{{$parameter[\"prospectId\"]}}"
						}
					}
				},
				{
					"name": "Get Prospect",
					"value": "Get Prospect",
					"action": "Get prospect",
					"description": "Retrieves the information of a specific prospect, by its `prospectId`.\n\r\n\r> For security and privacy reasons, this request returns masked prospect data. For unmasked information, see Get unmasked prospect.\n\r\n\r> Learn more about the [Profile System](https://developers.vtex.com/vtex-rest-api/docs/profile-system) and its other API endpoints.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/api/storage/profile-system/prospects/{{$parameter[\"prospectId\"]}}"
						}
					}
				},
				{
					"name": "Update Prospect",
					"value": "Update Prospect",
					"action": "Update prospect",
					"description": "Updates one or more fields of an existing prospect.\n\r\n\r> Learn more about the [Profile System](https://developers.vtex.com/vtex-rest-api/docs/profile-system) and its other API endpoints.",
					"routing": {
						"request": {
							"method": "PATCH",
							"url": "=/api/storage/profile-system/prospects/{{$parameter[\"prospectId\"]}}"
						}
					}
				},
				{
					"name": "Get Unmasked Prospect",
					"value": "Get Unmasked Prospect",
					"action": "Get unmasked prospect",
					"description": "Retrieves unmasked information of a specific prospect, by its `prospectId`.\n\r\n\r> Learn more about the [Profile System](https://developers.vtex.com/vtex-rest-api/docs/profile-system) and its other API endpoints.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/api/storage/profile-system/prospects/{{$parameter[\"prospectId\"]}}/unmask"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "POST /api/storage/profile-system/prospects",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Prospects"
					],
					"operation": [
						"Create Prospect"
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
						"Prospects"
					],
					"operation": [
						"Create Prospect"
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
						"Prospects"
					],
					"operation": [
						"Create Prospect"
					]
				}
			}
		},
		{
			"displayName": "POST /api/storage/profile-system/prospects<br/><br/>There's no body available for request, kindly use HTTP Request node to send body",
			"name": "operation",
			"type": "notice",
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Prospects"
					],
					"operation": [
						"Create Prospect"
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
						"Prospects"
					],
					"operation": [
						"Create Prospect"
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
						"Prospects"
					],
					"operation": [
						"Create Prospect"
					]
				}
			}
		},
		{
			"displayName": "DELETE /api/storage/profile-system/prospects/{prospectId}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Prospects"
					],
					"operation": [
						"Delete Prospect"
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
						"Prospects"
					],
					"operation": [
						"Delete Prospect"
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
						"Prospects"
					],
					"operation": [
						"Delete Prospect"
					]
				}
			}
		},
		{
			"displayName": "Prospect ID",
			"name": "prospectId",
			"required": true,
			"description": "ID of the prospect as returned by the Create prospect endpoint's response, in the `id` field.",
			"default": "51clk394-8534-447e-a0ca-1803p669c987",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Prospects"
					],
					"operation": [
						"Delete Prospect"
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
						"Prospects"
					],
					"operation": [
						"Delete Prospect"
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
						"Prospects"
					],
					"operation": [
						"Delete Prospect"
					]
				}
			}
		},
		{
			"displayName": "GET /api/storage/profile-system/prospects/{prospectId}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Prospects"
					],
					"operation": [
						"Get Prospect"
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
						"Prospects"
					],
					"operation": [
						"Get Prospect"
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
						"Prospects"
					],
					"operation": [
						"Get Prospect"
					]
				}
			}
		},
		{
			"displayName": "Prospect ID",
			"name": "prospectId",
			"required": true,
			"description": "ID of the prospect as returned by the Create prospect endpoint's response, in the `id` field.",
			"default": "51clk394-8534-447e-a0ca-1803p669c987",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Prospects"
					],
					"operation": [
						"Get Prospect"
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
						"Prospects"
					],
					"operation": [
						"Get Prospect"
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
						"Prospects"
					],
					"operation": [
						"Get Prospect"
					]
				}
			}
		},
		{
			"displayName": "PATCH /api/storage/profile-system/prospects/{prospectId}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Prospects"
					],
					"operation": [
						"Update Prospect"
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
						"Prospects"
					],
					"operation": [
						"Update Prospect"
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
						"Prospects"
					],
					"operation": [
						"Update Prospect"
					]
				}
			}
		},
		{
			"displayName": "Prospect ID",
			"name": "prospectId",
			"required": true,
			"description": "ID of the prospect as returned by the Create prospect endpoint's response, in the `id` field.",
			"default": "51clk394-8534-447e-a0ca-1803p669c987",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Prospects"
					],
					"operation": [
						"Update Prospect"
					]
				}
			}
		},
		{
			"displayName": "PATCH /api/storage/profile-system/prospects/{prospectId}<br/><br/>There's no body available for request, kindly use HTTP Request node to send body",
			"name": "operation",
			"type": "notice",
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Prospects"
					],
					"operation": [
						"Update Prospect"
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
						"Prospects"
					],
					"operation": [
						"Update Prospect"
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
						"Prospects"
					],
					"operation": [
						"Update Prospect"
					]
				}
			}
		},
		{
			"displayName": "GET /api/storage/profile-system/prospects/{prospectId}/unmask",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Prospects"
					],
					"operation": [
						"Get Unmasked Prospect"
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
						"Prospects"
					],
					"operation": [
						"Get Unmasked Prospect"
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
						"Prospects"
					],
					"operation": [
						"Get Unmasked Prospect"
					]
				}
			}
		},
		{
			"displayName": "Prospect ID",
			"name": "prospectId",
			"required": true,
			"description": "ID of the prospect as returned by the Create prospect endpoint's response, in the `id` field.",
			"default": "51clk394-8534-447e-a0ca-1803p669c987",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Prospects"
					],
					"operation": [
						"Get Unmasked Prospect"
					]
				}
			}
		},
		{
			"displayName": "Reason",
			"name": "reason",
			"required": true,
			"description": "Reason for requesting unmasked data.",
			"default": "data-validation",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "reason",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Prospects"
					],
					"operation": [
						"Get Unmasked Prospect"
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
						"Prospects"
					],
					"operation": [
						"Get Unmasked Prospect"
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
						"Prospects"
					],
					"operation": [
						"Get Unmasked Prospect"
					]
				}
			}
		},
];
