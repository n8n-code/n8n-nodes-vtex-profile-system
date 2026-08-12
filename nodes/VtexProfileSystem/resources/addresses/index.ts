import type { INodeProperties } from 'n8n-workflow';

export const addressesDescription: INodeProperties[] = [
                {
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Addresses"
					]
				}
			},
			"options": [
				{
					"name": "Get Client Addresses",
					"value": "Get Client Addresses",
					"action": "Get client addresses",
					"description": "Retrieves information of all addresses of a given client, by its `profileId`.\n\r\n\r> For security and privacy reasons, this request returns masked address data. For unmasked information, see Get unmasked client addresses.\n\r\n\r> Learn more about the [Profile System](https://developers.vtex.com/vtex-rest-api/docs/profile-system) and its other API endpoints.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/api/storage/profile-system/profiles/{{$parameter[\"profileId\"]}}/addresses"
						}
					}
				},
				{
					"name": "Create Client Address",
					"value": "Create Client Address",
					"action": "Create client address",
					"description": "Creates new address for a given client profile.\n\r\n\r> The `id` field returned by this request is the `addressId` used to retrieve or update information of a specific address later.\n\r\n\r> Learn more about the [Profile System](https://developers.vtex.com/vtex-rest-api/docs/profile-system) and its other API endpoints.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/api/storage/profile-system/profiles/{{$parameter[\"profileId\"]}}/addresses"
						}
					}
				},
				{
					"name": "Get Unmasked Client Addresses",
					"value": "Get Unmasked Client Addresses",
					"action": "Get unmasked client addresses",
					"description": "Retrieves unmasked information of all addresses of a given client, by its `profileId`.\n\r\n\r> Learn more about the [Profile System](https://developers.vtex.com/vtex-rest-api/docs/profile-system) and its other API endpoints.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/api/storage/profile-system/profiles/{{$parameter[\"profileId\"]}}/addresses/unmask"
						}
					}
				},
				{
					"name": "Delete Address",
					"value": "Delete Address",
					"action": "Delete address",
					"description": "Deletes a client's address by `profileId` and `addressId`.\n\r\n\r> Learn more about the [Profile System](https://developers.vtex.com/vtex-rest-api/docs/profile-system) and its other API endpoints.",
					"routing": {
						"request": {
							"method": "DELETE",
							"url": "=/api/storage/profile-system/profiles/{{$parameter[\"profileId\"]}}/addresses/{{$parameter[\"addressId\"]}}"
						}
					}
				},
				{
					"name": "Get Address",
					"value": "Get Address",
					"action": "Get address",
					"description": "Retrieves information of a specific address of a given client, by its respectives `adderssId` and `profileId`.\n\r\n\r> For security and privacy reasons, this request returns masked address data. For unmasked information, see Get unmasked address.\n\r\n\r> Learn more about the [Profile System](https://developers.vtex.com/vtex-rest-api/docs/profile-system) and its other API endpoints.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/api/storage/profile-system/profiles/{{$parameter[\"profileId\"]}}/addresses/{{$parameter[\"addressId\"]}}"
						}
					}
				},
				{
					"name": "Update Client Address",
					"value": "Update Client Address",
					"action": "Update client address",
					"description": "Updates one or more fields of an existing address for a given client profile.\n\r\n\r> Learn more about the [Profile System](https://developers.vtex.com/vtex-rest-api/docs/profile-system) and its other API endpoints.",
					"routing": {
						"request": {
							"method": "PATCH",
							"url": "=/api/storage/profile-system/profiles/{{$parameter[\"profileId\"]}}/addresses/{{$parameter[\"addressId\"]}}"
						}
					}
				},
				{
					"name": "Get Unmasked Address",
					"value": "Get Unmasked Address",
					"action": "Get unmasked address",
					"description": "Retrieves unmasked information of a specific address of a given client, by its respectives `adderssId` and `profileId`.\n\r\n\r> Learn more about the [Profile System](https://developers.vtex.com/vtex-rest-api/docs/profile-system) and its other API endpoints.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/api/storage/profile-system/profiles/{{$parameter[\"profileId\"]}}/addresses/{{$parameter[\"addressId\"]}}/unmask"
						}
					}
				},
				{
					"name": "Get Address By Version",
					"value": "Get Address By Version",
					"action": "Get address by version",
					"description": "Retrieves information of a specific version address of a given client.\n\r\n\r> For security and privacy reasons, this request returns masked address data by version. For unmasked information, see Get unmasked address by version.\n\r\n\r> Learn more about the [Profile System](https://developers.vtex.com/vtex-rest-api/docs/profile-system) and its other API endpoints.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/api/storage/profile-system/profiles/{{$parameter[\"profileId\"]}}/addresses/{{$parameter[\"addressId\"]}}/versions/{{$parameter[\"addressVersionId\"]}}"
						}
					}
				},
				{
					"name": "Get Unmasked Address By Version",
					"value": "Get Unmasked Address By Version",
					"action": "Get unmasked address by version",
					"description": "Retrieves unmasked information of a specific address version of a given client.\n\r\n\r> Learn more about the [Profile System](https://developers.vtex.com/vtex-rest-api/docs/profile-system) and its other API endpoints.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/api/storage/profile-system/profiles/{{$parameter[\"profileId\"]}}/addresses/{{$parameter[\"addressId\"]}}/versions/{{$parameter[\"addressVersionId\"]}}/unmask"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "GET /api/storage/profile-system/profiles/{profileId}/addresses",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Addresses"
					],
					"operation": [
						"Get Client Addresses"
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
						"Addresses"
					],
					"operation": [
						"Get Client Addresses"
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
						"Addresses"
					],
					"operation": [
						"Get Client Addresses"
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
						"Addresses"
					],
					"operation": [
						"Get Client Addresses"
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
						"Addresses"
					],
					"operation": [
						"Get Client Addresses"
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
						"Addresses"
					],
					"operation": [
						"Get Client Addresses"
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
						"Addresses"
					],
					"operation": [
						"Get Client Addresses"
					]
				}
			}
		},
		{
			"displayName": "POST /api/storage/profile-system/profiles/{profileId}/addresses",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Addresses"
					],
					"operation": [
						"Create Client Address"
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
						"Addresses"
					],
					"operation": [
						"Create Client Address"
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
						"Addresses"
					],
					"operation": [
						"Create Client Address"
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
						"Addresses"
					],
					"operation": [
						"Create Client Address"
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
						"Addresses"
					],
					"operation": [
						"Create Client Address"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Administrative Area Level 1",
			"name": "administrativeAreaLevel1",
			"type": "string",
			"default": "RJ",
			"description": "Name of administrative area, such as the state or province.",
			"routing": {
				"send": {
					"property": "administrativeAreaLevel1",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Addresses"
					],
					"operation": [
						"Create Client Address"
					]
				}
			}
		},
		{
			"displayName": "Country Code",
			"name": "countryCode",
			"type": "string",
			"default": "BR",
			"description": "Two letter country code.",
			"routing": {
				"send": {
					"property": "countryCode",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Addresses"
					],
					"operation": [
						"Create Client Address"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Country Name",
			"name": "countryName",
			"type": "string",
			"default": "Brasil",
			"description": "Name of the address country.",
			"routing": {
				"send": {
					"property": "countryName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Addresses"
					],
					"operation": [
						"Create Client Address"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Locality",
			"name": "locality",
			"type": "string",
			"default": "Locality",
			"description": "Name of address locality, such as the city.",
			"routing": {
				"send": {
					"property": "locality",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Addresses"
					],
					"operation": [
						"Create Client Address"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Locality Area Level 1",
			"name": "localityAreaLevel1",
			"type": "string",
			"default": "Locality area",
			"description": "Name of the address locality area, such as the neighborhood or district.",
			"routing": {
				"send": {
					"property": "localityAreaLevel1",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Addresses"
					],
					"operation": [
						"Create Client Address"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Postal Code",
			"name": "postalCode",
			"type": "string",
			"default": "20200-000",
			"description": "Address postal code.",
			"routing": {
				"send": {
					"property": "postalCode",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Addresses"
					],
					"operation": [
						"Create Client Address"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Route",
			"name": "route",
			"type": "string",
			"default": "51",
			"description": "Address route or street name.",
			"routing": {
				"send": {
					"property": "route",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Addresses"
					],
					"operation": [
						"Create Client Address"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Street Number",
			"name": "streetNumber",
			"type": "string",
			"default": "999",
			"description": "Address street number.",
			"routing": {
				"send": {
					"property": "streetNumber",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Addresses"
					],
					"operation": [
						"Create Client Address"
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
						"Addresses"
					],
					"operation": [
						"Create Client Address"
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
						"Addresses"
					],
					"operation": [
						"Create Client Address"
					]
				}
			}
		},
		{
			"displayName": "GET /api/storage/profile-system/profiles/{profileId}/addresses/unmask",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Addresses"
					],
					"operation": [
						"Get Unmasked Client Addresses"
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
						"Addresses"
					],
					"operation": [
						"Get Unmasked Client Addresses"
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
						"Addresses"
					],
					"operation": [
						"Get Unmasked Client Addresses"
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
						"Addresses"
					],
					"operation": [
						"Get Unmasked Client Addresses"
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
						"Addresses"
					],
					"operation": [
						"Get Unmasked Client Addresses"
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
						"Addresses"
					],
					"operation": [
						"Get Unmasked Client Addresses"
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
						"Addresses"
					],
					"operation": [
						"Get Unmasked Client Addresses"
					]
				}
			}
		},
		{
			"displayName": "DELETE /api/storage/profile-system/profiles/{profileId}/addresses/{addressId}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Addresses"
					],
					"operation": [
						"Delete Address"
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
						"Addresses"
					],
					"operation": [
						"Delete Address"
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
						"Addresses"
					],
					"operation": [
						"Delete Address"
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
						"Addresses"
					],
					"operation": [
						"Delete Address"
					]
				}
			}
		},
		{
			"displayName": "Address ID",
			"name": "addressId",
			"required": true,
			"description": "ID of a client's specific address as returned in the Create client address endpoint's response, in the `id` field.",
			"default": "bf82180e-cf9e-4089-9af6-ae1518555992",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Addresses"
					],
					"operation": [
						"Delete Address"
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
						"Addresses"
					],
					"operation": [
						"Delete Address"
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
						"Addresses"
					],
					"operation": [
						"Delete Address"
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
						"Addresses"
					],
					"operation": [
						"Delete Address"
					]
				}
			}
		},
		{
			"displayName": "GET /api/storage/profile-system/profiles/{profileId}/addresses/{addressId}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Addresses"
					],
					"operation": [
						"Get Address"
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
						"Addresses"
					],
					"operation": [
						"Get Address"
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
						"Addresses"
					],
					"operation": [
						"Get Address"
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
						"Addresses"
					],
					"operation": [
						"Get Address"
					]
				}
			}
		},
		{
			"displayName": "Address ID",
			"name": "addressId",
			"required": true,
			"description": "ID of a client's specific address as returned in the Create client address endpoint's response, in the `id` field.",
			"default": "bf82180e-cf9e-4089-9af6-ae1518555992",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Addresses"
					],
					"operation": [
						"Get Address"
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
						"Addresses"
					],
					"operation": [
						"Get Address"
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
						"Addresses"
					],
					"operation": [
						"Get Address"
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
						"Addresses"
					],
					"operation": [
						"Get Address"
					]
				}
			}
		},
		{
			"displayName": "PATCH /api/storage/profile-system/profiles/{profileId}/addresses/{addressId}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Addresses"
					],
					"operation": [
						"Update Client Address"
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
						"Addresses"
					],
					"operation": [
						"Update Client Address"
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
						"Addresses"
					],
					"operation": [
						"Update Client Address"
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
						"Addresses"
					],
					"operation": [
						"Update Client Address"
					]
				}
			}
		},
		{
			"displayName": "Address ID",
			"name": "addressId",
			"required": true,
			"description": "ID of a client's specific address as returned in the Create client address endpoint's response, in the `id` field.",
			"default": "bf82180e-cf9e-4089-9af6-ae1518555992",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Addresses"
					],
					"operation": [
						"Update Client Address"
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
						"Addresses"
					],
					"operation": [
						"Update Client Address"
					]
				}
			}
		},
		{
			"displayName": "Administrative Area Level 1",
			"name": "administrativeAreaLevel1",
			"type": "string",
			"default": "RJ",
			"description": "Name of administrative area, such as the state or province.",
			"routing": {
				"send": {
					"property": "administrativeAreaLevel1",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Addresses"
					],
					"operation": [
						"Update Client Address"
					]
				}
			}
		},
		{
			"displayName": "Country Code",
			"name": "countryCode",
			"type": "string",
			"default": "BR",
			"description": "Two letter country code.",
			"routing": {
				"send": {
					"property": "countryCode",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Addresses"
					],
					"operation": [
						"Update Client Address"
					]
				}
			}
		},
		{
			"displayName": "Country Name",
			"name": "countryName",
			"type": "string",
			"default": "Brasil",
			"description": "Name of the address country.",
			"routing": {
				"send": {
					"property": "countryName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Addresses"
					],
					"operation": [
						"Update Client Address"
					]
				}
			}
		},
		{
			"displayName": "Locality",
			"name": "locality",
			"type": "string",
			"default": "Locality",
			"description": "Name of address locality, such as the city.",
			"routing": {
				"send": {
					"property": "locality",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Addresses"
					],
					"operation": [
						"Update Client Address"
					]
				}
			}
		},
		{
			"displayName": "Locality Area Level 1",
			"name": "localityAreaLevel1",
			"type": "string",
			"default": "Locality area",
			"description": "Name of the address locality area, such as the neighborhood or district.",
			"routing": {
				"send": {
					"property": "localityAreaLevel1",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Addresses"
					],
					"operation": [
						"Update Client Address"
					]
				}
			}
		},
		{
			"displayName": "Postal Code",
			"name": "postalCode",
			"type": "string",
			"default": "20200-000",
			"description": "Address postal code.",
			"routing": {
				"send": {
					"property": "postalCode",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Addresses"
					],
					"operation": [
						"Update Client Address"
					]
				}
			}
		},
		{
			"displayName": "Route",
			"name": "route",
			"type": "string",
			"default": "Brasil",
			"description": "Name of the address country.",
			"routing": {
				"send": {
					"property": "route",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Addresses"
					],
					"operation": [
						"Update Client Address"
					]
				}
			}
		},
		{
			"displayName": "Street Number",
			"name": "streetNumber",
			"type": "string",
			"default": "Brasil",
			"description": "Name of the address country.",
			"routing": {
				"send": {
					"property": "streetNumber",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Addresses"
					],
					"operation": [
						"Update Client Address"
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
						"Addresses"
					],
					"operation": [
						"Update Client Address"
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
						"Addresses"
					],
					"operation": [
						"Update Client Address"
					]
				}
			}
		},
		{
			"displayName": "GET /api/storage/profile-system/profiles/{profileId}/addresses/{addressId}/unmask",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Addresses"
					],
					"operation": [
						"Get Unmasked Address"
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
						"Addresses"
					],
					"operation": [
						"Get Unmasked Address"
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
						"Addresses"
					],
					"operation": [
						"Get Unmasked Address"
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
						"Addresses"
					],
					"operation": [
						"Get Unmasked Address"
					]
				}
			}
		},
		{
			"displayName": "Address ID",
			"name": "addressId",
			"required": true,
			"description": "ID of a client's specific address as returned in the Create client address endpoint's response, in the `id` field.",
			"default": "bf82180e-cf9e-4089-9af6-ae1518555992",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Addresses"
					],
					"operation": [
						"Get Unmasked Address"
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
						"Addresses"
					],
					"operation": [
						"Get Unmasked Address"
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
						"Addresses"
					],
					"operation": [
						"Get Unmasked Address"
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
						"Addresses"
					],
					"operation": [
						"Get Unmasked Address"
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
						"Addresses"
					],
					"operation": [
						"Get Unmasked Address"
					]
				}
			}
		},
		{
			"displayName": "GET /api/storage/profile-system/profiles/{profileId}/addresses/{addressId}/versions/{addressVersionId}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Addresses"
					],
					"operation": [
						"Get Address By Version"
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
						"Addresses"
					],
					"operation": [
						"Get Address By Version"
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
						"Addresses"
					],
					"operation": [
						"Get Address By Version"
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
						"Addresses"
					],
					"operation": [
						"Get Address By Version"
					]
				}
			}
		},
		{
			"displayName": "Address ID",
			"name": "addressId",
			"required": true,
			"description": "ID of a client's specific address as returned in the Create client address endpoint's response, in the `id` field.",
			"default": "bf82180e-cf9e-4089-9af6-ae1518555992",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Addresses"
					],
					"operation": [
						"Get Address By Version"
					]
				}
			}
		},
		{
			"displayName": "Address Version ID",
			"name": "addressVersionId",
			"required": true,
			"description": "ID of the version of a given client's address as returned by endpoints that create or update address information in the `version` field.",
			"default": "86dfae79-1d23-43f2-a643-2fc8f1839461",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Addresses"
					],
					"operation": [
						"Get Address By Version"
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
						"Addresses"
					],
					"operation": [
						"Get Address By Version"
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
						"Addresses"
					],
					"operation": [
						"Get Address By Version"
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
						"Addresses"
					],
					"operation": [
						"Get Address By Version"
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
						"Addresses"
					],
					"operation": [
						"Get Address By Version"
					]
				}
			}
		},
		{
			"displayName": "GET /api/storage/profile-system/profiles/{profileId}/addresses/{addressId}/versions/{addressVersionId}/unmask",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Addresses"
					],
					"operation": [
						"Get Unmasked Address By Version"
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
						"Addresses"
					],
					"operation": [
						"Get Unmasked Address By Version"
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
						"Addresses"
					],
					"operation": [
						"Get Unmasked Address By Version"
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
						"Addresses"
					],
					"operation": [
						"Get Unmasked Address By Version"
					]
				}
			}
		},
		{
			"displayName": "Address ID",
			"name": "addressId",
			"required": true,
			"description": "ID of a client's specific address as returned in the Create client address endpoint's response, in the `id` field.",
			"default": "bf82180e-cf9e-4089-9af6-ae1518555992",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Addresses"
					],
					"operation": [
						"Get Unmasked Address By Version"
					]
				}
			}
		},
		{
			"displayName": "Address Version ID",
			"name": "addressVersionId",
			"required": true,
			"description": "ID of the version of a given client's address as returned by endpoints that create or update address information in the `version` field.",
			"default": "86dfae79-1d23-43f2-a643-2fc8f1839461",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Addresses"
					],
					"operation": [
						"Get Unmasked Address By Version"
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
						"Addresses"
					],
					"operation": [
						"Get Unmasked Address By Version"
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
						"Addresses"
					],
					"operation": [
						"Get Unmasked Address By Version"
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
						"Addresses"
					],
					"operation": [
						"Get Unmasked Address By Version"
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
						"Addresses"
					],
					"operation": [
						"Get Unmasked Address By Version"
					]
				}
			}
		},
];
