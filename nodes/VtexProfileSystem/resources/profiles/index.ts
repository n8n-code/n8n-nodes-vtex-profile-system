import type { INodeProperties } from 'n8n-workflow';

export const profilesDescription: INodeProperties[] = [
                {
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Profiles"
					]
				}
			},
			"options": [
				{
					"name": "Create Client Profile",
					"value": "Create Client Profile",
					"action": "Create client profile",
					"description": "Creates new client profile.\n\r\n\r> Since your store's profile schema is customizable, the schema and examples presented below may differ from yours. Your integration must be adapted accordingly.\n\r\n\r> The `id` field returned by this request is the `profileId` used to retrieve information on a specific profile later.\n\r\n\r> Learn more about the [Profile System](https://developers.vtex.com/vtex-rest-api/docs/profile-system) and its other API endpoints.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/api/storage/profile-system/profiles"
						}
					}
				},
				{
					"name": "Delete Client Profile",
					"value": "Delete Client Profile",
					"action": "Delete client profile",
					"description": "Deletes a client profile by `profileId`.\n\r\n\r> Learn more about the [Profile System](https://developers.vtex.com/vtex-rest-api/docs/profile-system) and its other API endpoints.",
					"routing": {
						"request": {
							"method": "DELETE",
							"url": "=/api/storage/profile-system/profiles/{{$parameter[\"profileId\"]}}"
						}
					}
				},
				{
					"name": "Get Profile",
					"value": "Get Profile",
					"action": "Get profile",
					"description": "Retrieves the information of a specific client, by its `profileId`.\n\r\n\r> Since your store's profile schema is customizable, the schema and examples presented below may differ from yours. Your integration must be adapted accordingly.\n\r\n\r> For security and privacy reasons, this request returns masked profile data. For unmasked information, see Get unmasked profile.\n\r\n\r> Learn more about the [Profile System](https://developers.vtex.com/vtex-rest-api/docs/profile-system) and its other API endpoints.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/api/storage/profile-system/profiles/{{$parameter[\"profileId\"]}}"
						}
					}
				},
				{
					"name": "Update Client Profile",
					"value": "Update Client Profile",
					"action": "Updates client profile",
					"description": "Updates one or more fields of an existing client profile.\n\r\n\r> Since your store's profile schema is customizable, the schema and examples presented below may differ from yours. Your integration must be adapted accordingly.\n\r\n\r> Learn more about the [Profile System](https://developers.vtex.com/vtex-rest-api/docs/profile-system) and its other API endpoints.",
					"routing": {
						"request": {
							"method": "PATCH",
							"url": "=/api/storage/profile-system/profiles/{{$parameter[\"profileId\"]}}"
						}
					}
				},
				{
					"name": "Get Unmasked Profile",
					"value": "Get Unmasked Profile",
					"action": "Get unmasked profile",
					"description": "Retrieves unmasked information of a specific client, by its `profileId`.\n\r\n\r> Since your store's profile schema is customizable, the schema and examples presented below may differ from yours. Your integration must be adapted accordingly.\n\r\n\r> Learn more about the [Profile System](https://developers.vtex.com/vtex-rest-api/docs/profile-system) and its other API endpoints.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/api/storage/profile-system/profiles/{{$parameter[\"profileId\"]}}/unmask"
						}
					}
				},
				{
					"name": "Get Profile By Version",
					"value": "Get Profile By Version",
					"action": "Get profile by version",
					"description": "Retrieves the information of a specific version of a client profile.\n\r\n\r> Since your store's profile schema is customizable, the schema and examples presented below may differ from yours. Your integration must be adapted accordingly.\n\r\n\r> For security and privacy reasons, this request returns masked profile data. For unmasked information, see Get unmasked profile by version.\n\r\n\r> Learn more about the [Profile System](https://developers.vtex.com/vtex-rest-api/docs/profile-system) and its other API endpoints.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/api/storage/profile-system/profiles/{{$parameter[\"profileId\"]}}/versions/{{$parameter[\"profileVersionId\"]}}"
						}
					}
				},
				{
					"name": "Get Unmasked Profile By Version",
					"value": "Get Unmasked Profile By Version",
					"action": "Get unmasked profile by version",
					"description": "Retrieves unmasked information of a specific version of a client profile.\n\r\n\r> Since your store's profile schema is customizable, the schema and examples presented below may differ from yours. Your integration must be adapted accordingly.\n\r\n\r> Learn more about the [Profile System](https://developers.vtex.com/vtex-rest-api/docs/profile-system) and its other API endpoints.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/api/storage/profile-system/profiles/{{$parameter[\"profileId\"]}}/versions/{{$parameter[\"profileVersionId\"]}}/unmask"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "POST /api/storage/profile-system/profiles",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Profiles"
					],
					"operation": [
						"Create Client Profile"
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
						"Profiles"
					],
					"operation": [
						"Create Client Profile"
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
						"Profiles"
					],
					"operation": [
						"Create Client Profile"
					]
				}
			}
		},
		{
			"displayName": "Ttl",
			"name": "ttl",
			"description": "This parameter sets the the Time To Live (TTL), in days, of the specific document being created or updated with this request. After this period of time from the moment of the request, the document is deleted. By sending this parameter you override the TTL set for the schema.\n\r\n\r> Currently, the available default document schemas have no TTL. This means that documents are stored indefinitely, unless a TTL is sent when creating or updating.",
			"default": 365,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "ttl",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Profiles"
					],
					"operation": [
						"Create Client Profile"
					]
				}
			}
		},
		{
			"displayName": "Birth Date",
			"name": "birthDate",
			"type": "string",
			"default": "1925-11-17",
			"description": "Client's birth date in ISO 8601 format.",
			"routing": {
				"send": {
					"property": "birthDate",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Profiles"
					],
					"operation": [
						"Create Client Profile"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Document",
			"name": "document",
			"type": "string",
			"default": "12345678900",
			"description": "Client's document.",
			"routing": {
				"send": {
					"property": "document",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Profiles"
					],
					"operation": [
						"Create Client Profile"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Document Type",
			"name": "documentType",
			"type": "string",
			"default": "CPF",
			"description": "Type of document informed in `document`.",
			"routing": {
				"send": {
					"property": "documentType",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Profiles"
					],
					"operation": [
						"Create Client Profile"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Email",
			"name": "email",
			"type": "string",
			"default": "john.doe@example.com",
			"description": "Client's email address.",
			"routing": {
				"send": {
					"property": "email",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Profiles"
					],
					"operation": [
						"Create Client Profile"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "First Name",
			"name": "firstName",
			"type": "string",
			"default": "John",
			"description": "Client's first name.",
			"routing": {
				"send": {
					"property": "firstName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Profiles"
					],
					"operation": [
						"Create Client Profile"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Last Name",
			"name": "lastName",
			"type": "string",
			"default": "Doe",
			"description": "Client's last name.",
			"routing": {
				"send": {
					"property": "lastName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Profiles"
					],
					"operation": [
						"Create Client Profile"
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
						"Profiles"
					],
					"operation": [
						"Create Client Profile"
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
						"Profiles"
					],
					"operation": [
						"Create Client Profile"
					]
				}
			}
		},
		{
			"displayName": "DELETE /api/storage/profile-system/profiles/{profileId}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Profiles"
					],
					"operation": [
						"Delete Client Profile"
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
						"Profiles"
					],
					"operation": [
						"Delete Client Profile"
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
						"Profiles"
					],
					"operation": [
						"Delete Client Profile"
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
						"Profiles"
					],
					"operation": [
						"Delete Client Profile"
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
						"Profiles"
					],
					"operation": [
						"Delete Client Profile"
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
						"Profiles"
					],
					"operation": [
						"Delete Client Profile"
					]
				}
			}
		},
		{
			"displayName": "GET /api/storage/profile-system/profiles/{profileId}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Profiles"
					],
					"operation": [
						"Get Profile"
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
						"Profiles"
					],
					"operation": [
						"Get Profile"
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
						"Profiles"
					],
					"operation": [
						"Get Profile"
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
						"Profiles"
					],
					"operation": [
						"Get Profile"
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
						"Profiles"
					],
					"operation": [
						"Get Profile"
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
						"Profiles"
					],
					"operation": [
						"Get Profile"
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
						"Profiles"
					],
					"operation": [
						"Get Profile"
					]
				}
			}
		},
		{
			"displayName": "PATCH /api/storage/profile-system/profiles/{profileId}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Profiles"
					],
					"operation": [
						"Update Client Profile"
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
						"Profiles"
					],
					"operation": [
						"Update Client Profile"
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
						"Profiles"
					],
					"operation": [
						"Update Client Profile"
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
						"Profiles"
					],
					"operation": [
						"Update Client Profile"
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
						"Profiles"
					],
					"operation": [
						"Update Client Profile"
					]
				}
			}
		},
		{
			"displayName": "Ttl",
			"name": "ttl",
			"description": "This parameter sets the the Time To Live (TTL), in days, of the specific document being created or updated with this request. After this period of time from the moment of the request, the document is deleted. By sending this parameter you override the TTL set for the schema.\n\r\n\r> Currently, the available default document schemas have no TTL. This means that documents are stored indefinitely, unless a TTL is sent when creating or updating.",
			"default": 365,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "ttl",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Profiles"
					],
					"operation": [
						"Update Client Profile"
					]
				}
			}
		},
		{
			"displayName": "Birth Date",
			"name": "birthDate",
			"type": "string",
			"default": "1925-11-17",
			"description": "Client's birth date in ISO 8601 format.",
			"routing": {
				"send": {
					"property": "birthDate",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Profiles"
					],
					"operation": [
						"Update Client Profile"
					]
				}
			}
		},
		{
			"displayName": "Document",
			"name": "document",
			"type": "string",
			"default": "12345678900",
			"description": "Client's document.",
			"routing": {
				"send": {
					"property": "document",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Profiles"
					],
					"operation": [
						"Update Client Profile"
					]
				}
			}
		},
		{
			"displayName": "Document Type",
			"name": "documentType",
			"type": "string",
			"default": "CPF",
			"description": "Type of document informed in `document`.",
			"routing": {
				"send": {
					"property": "documentType",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Profiles"
					],
					"operation": [
						"Update Client Profile"
					]
				}
			}
		},
		{
			"displayName": "Email",
			"name": "email",
			"type": "string",
			"default": "john.doe@example.com",
			"description": "Client's email address.",
			"routing": {
				"send": {
					"property": "email",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Profiles"
					],
					"operation": [
						"Update Client Profile"
					]
				}
			}
		},
		{
			"displayName": "First Name",
			"name": "firstName",
			"type": "string",
			"default": "John",
			"description": "Client's first name.",
			"routing": {
				"send": {
					"property": "firstName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Profiles"
					],
					"operation": [
						"Update Client Profile"
					]
				}
			}
		},
		{
			"displayName": "Last Name",
			"name": "lastName",
			"type": "string",
			"default": "Doe",
			"description": "Client's last name.",
			"routing": {
				"send": {
					"property": "lastName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Profiles"
					],
					"operation": [
						"Update Client Profile"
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
						"Profiles"
					],
					"operation": [
						"Update Client Profile"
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
						"Profiles"
					],
					"operation": [
						"Update Client Profile"
					]
				}
			}
		},
		{
			"displayName": "GET /api/storage/profile-system/profiles/{profileId}/unmask",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Profiles"
					],
					"operation": [
						"Get Unmasked Profile"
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
						"Profiles"
					],
					"operation": [
						"Get Unmasked Profile"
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
						"Profiles"
					],
					"operation": [
						"Get Unmasked Profile"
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
						"Profiles"
					],
					"operation": [
						"Get Unmasked Profile"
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
						"Profiles"
					],
					"operation": [
						"Get Unmasked Profile"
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
						"Profiles"
					],
					"operation": [
						"Get Unmasked Profile"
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
						"Profiles"
					],
					"operation": [
						"Get Unmasked Profile"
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
						"Profiles"
					],
					"operation": [
						"Get Unmasked Profile"
					]
				}
			}
		},
		{
			"displayName": "GET /api/storage/profile-system/profiles/{profileId}/versions/{profileVersionId}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Profiles"
					],
					"operation": [
						"Get Profile By Version"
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
						"Profiles"
					],
					"operation": [
						"Get Profile By Version"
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
						"Profiles"
					],
					"operation": [
						"Get Profile By Version"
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
						"Profiles"
					],
					"operation": [
						"Get Profile By Version"
					]
				}
			}
		},
		{
			"displayName": "Profile Version ID",
			"name": "profileVersionId",
			"required": true,
			"description": "ID of the version of the client's profile as returned by endpoints that create or update profile information in the `version` field.",
			"default": "70caf394-8534-447e-a0ca-1803c669c771",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Profiles"
					],
					"operation": [
						"Get Profile By Version"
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
						"Profiles"
					],
					"operation": [
						"Get Profile By Version"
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
						"Profiles"
					],
					"operation": [
						"Get Profile By Version"
					]
				}
			}
		},
		{
			"displayName": "GET /api/storage/profile-system/profiles/{profileId}/versions/{profileVersionId}/unmask",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Profiles"
					],
					"operation": [
						"Get Unmasked Profile By Version"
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
						"Profiles"
					],
					"operation": [
						"Get Unmasked Profile By Version"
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
						"Profiles"
					],
					"operation": [
						"Get Unmasked Profile By Version"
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
						"Profiles"
					],
					"operation": [
						"Get Unmasked Profile By Version"
					]
				}
			}
		},
		{
			"displayName": "Profile Version ID",
			"name": "profileVersionId",
			"required": true,
			"description": "ID of the version of the client's profile as returned by endpoints that create or update profile information in the `version` field.",
			"default": "70caf394-8534-447e-a0ca-1803c669c771",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Profiles"
					],
					"operation": [
						"Get Unmasked Profile By Version"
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
						"Profiles"
					],
					"operation": [
						"Get Unmasked Profile By Version"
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
						"Profiles"
					],
					"operation": [
						"Get Unmasked Profile By Version"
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
						"Profiles"
					],
					"operation": [
						"Get Unmasked Profile By Version"
					]
				}
			}
		},
];
