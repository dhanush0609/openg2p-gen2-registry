Personal Info Tab

1.fr_farmer_personal_details
                {
  "panels": [
    {
      "panels": [
        {
          "widgets": [
            {
              "widget": "text",
              "widget-id": "email",
              "widget-type": "input",
              "widget-label": "Email",
              "widget-data-path": "a1a4d25a-1cd4-4356-abac-985a0b3c6bcd.email"
            },
            {
              "widget": "boolean",
              "widget-id": "personal_phone_number",
              "widget-type": "input",
              "widget-label": "Do you have a personal phone number?",
              "widget-data-path": "a1a4d25a-1cd4-4356-abac-985a0b3c6bcd.personal_phone_number",
              "widget-data-format": {
                "allowUnset": false,
                "booleanControlType": "radio",
                "booleanRepresentation": "yes-no"
              }
            },
            {
              "widget": "table",
              "widget-id": "phone_numbers",
              "widget-type": "table",
              "widget-label": "Phone Numbers",
              "widget-data-path": "a1a4d25a-1cd4-4356-abac-985a0b3c6bcd.phone_numbers",
              "widget-data-columns": [
                {
                  "widget": "phone",
                  "column-key": "phone_number",
                  "widget-type": "input",
                  "widget-label": "Phone Numbers",
                  "widget-data-path": "phone_number"
                },
                {
                  "widget": "select",
                  "column-key": "type",
                  "widget-type": "input",
                  "widget-label": "Type",
                  "widget-data-path": "type",
                  "widget-data-source": {
                    "type": "static",
                    "options": [
                      {
                        "label": "Primary",
                        "value": "primary"
                      },
                      {
                        "label": "Secondary",
                        "value": "secondary"
                      },
                      {
                        "label": "Other",
                        "value": "other"
                      }
                    ]
                  }
                },
                {
                  "widget": "select",
                  "column-key": "country",
                  "widget-type": "input",
                  "widget-label": "Country",
                  "widget-data-path": "country",
                  "widget-data-source": {
                    "type": "api",
                    "method": "POST",
                    "params": {
                      "attribute_id": "COUNTRY"
                    },
                    "service": "attributes",
                    "endpoint": "values",
                    "labelKey": "value_display",
                    "valueKey": "value_code",
                    "page_size": 500
                  }
                },
                {
                  "widget": "date",
                  "column-key": "date_collected",
                  "widget-type": "input",
                  "widget-label": "Date Collected",
                  "widget-data-path": "date_collected"
                }
              ],
              "widget-data-options": {
                "action": "show",
                "condition": {
                  "field": "a1a4d25a-1cd4-4356-abac-985a0b3c6bcd.personal_phone_number",
                  "value": true,
                  "operator": "equals"
                }
              },
              "widget-data-add-label": "Add a line",
              "widget-data-operations": {
                "add": true,
                "edit": true,
                "remove": true
              }
            }
          ],
          "panel-id": "panel_personal_information",
          "panel-orientation": "vertical"
        }
      ],
      "panel-id": "panel_personal_information_main",
      "panel-orientation": "horizontal"
    }
  ],
  "section-id": "personal_information",
  "section-title": "Personal Information",
  "section-editable": true
}

fr_farmer_location
{
  "panels": [
    {
      "panels": [
        {
          "widgets": [
            {
              "widget": "select",
              "widget-id": "region",
              "widget-type": "input",
              "widget-label": "Region",
              "widget-readonly": false,
              "widget-required": false,
              "widget-geo-config": {
                "level": "admin1",
                "isLastLevel": false,
                "parentWidgetId": null
              },
              "widget-data-source": {
                "type": "api",
                "method": "POST",
                "service": "master-data",
                "endpoint": "geo-level-values",
                "level_id": "region",
                "dependsOn": ""
              }
            },
            {
              "widget": "select",
              "widget-id": "zone",
              "widget-type": "input",
              "widget-label": "Zone",
              "widget-readonly": false,
              "widget-required": false,
              "widget-geo-config": {
                "level": "admin2",
                "isLastLevel": false,
                "parentWidgetId": "region"
              },
              "widget-data-source": {
                "type": "api",
                "method": "POST",
                "service": "master-data",
                "endpoint": "geo-level-values",
                "level_id": "zone",
                "dependsOn": "region"
              }
            }
          ],
          "panel-id": "panel_location_1",
          "panel-orientation": "vertical"
        }
      ],
      "panel-id": "panel_location_main_1",
      "panel-orientation": "horizontal"
    },
    {
      "panels": [
        {
          "widgets": [
            {
              "widget": "select",
              "widget-id": "woreda",
              "widget-type": "input",
              "widget-label": "Woreda",
              "widget-readonly": false,
              "widget-required": false,
              "widget-geo-config": {
                "level": "admin3",
                "isLastLevel": false,
                "parentWidgetId": "zone"
              },
              "widget-data-source": {
                "type": "api",
                "method": "POST",
                "service": "master-data",
                "endpoint": "geo-level-values",
                "level_id": "woreda",
                "dependsOn": "zone"
              }
            },
            {
              "widget": "select",
              "widget-id": "kebele",
              "widget-type": "input",
              "widget-label": "Kebele",
              "widget-readonly": false,
              "widget-required": false,
              "widget-geo-config": {
                "level": "admin4",
                "isLastLevel": true,
                "parentWidgetId": "woreda"
              },
              "widget-data-source": {
                "type": "api",
                "method": "POST",
                "service": "master-data",
                "endpoint": "geo-level-values",
                "level_id": "kebele",
                "dependsOn": "woreda"
              }
            }
          ],
          "panel-id": "panel_location_2",
          "panel-orientation": "vertical"
        }
      ],
      "panel-id": "panel_location_main_2",
      "panel-orientation": "horizontal"
    },
    {
      "panels": [
        {
          "widgets": [
            {
              "widget": "number",
              "widget-id": "longitude",
              "widget-type": "input",
              "widget-label": "Geo Longitude",
              "widget-readonly": false,
              "widget-required": false,
              "widget-data-path": "a1a4d25a-1cd4-4356-abac-985a0b3c6bcd.longitude",
              "widget-data-format": {
                "textAlign": "right",
                "allowSigned": true,
                "numericType": "decimal",
                "formatOnBlur": true,
                "roundingMode": "round",
                "decimalPlaces": 6,
                "decimalSeparator": ".",
                "thousandSeparator": ","
              }
            },
            {
              "widget": "number",
              "widget-id": "latitude",
              "widget-type": "input",
              "widget-label": "Geo Latitude",
              "widget-readonly": false,
              "widget-required": false,
              "widget-data-path": "a1a4d25a-1cd4-4356-abac-985a0b3c6bcd.latitude",
              "widget-data-format": {
                "textAlign": "right",
                "allowSigned": true,
                "numericType": "decimal",
                "formatOnBlur": true,
                "roundingMode": "round",
                "decimalPlaces": 6,
                "decimalSeparator": ".",
                "thousandSeparator": ","
              }
            }
          ],
          "panel-id": "panel_location_3",
          "panel-orientation": "vertical"
        }
      ],
      "panel-id": "panel_location_main_3",
      "panel-orientation": "horizontal"
    }
  ],
  "section-id": "farmer_location",
  "section-title": "LOCATION",
  "section-editable": true,
  "section-supporting-documents": []
}

fr_farmer_birth_information
{
  "panels": [
    {
      "panels": [
        {
          "widgets": [
            {
              "widget": "date",
              "widget-id": "date_of_birth_gc",
              "widget-type": "input",
              "widget-label": "Date Of Birth (GC)",
              "widget-readonly": false,
              "widget-required": false,
              "widget-data-path": "date_of_birth_gc"
            },
            {
              "widget": "date",
              "widget-id": "date_of_birth_ec",
              "widget-type": "input",
              "widget-label": "Date Of Birth (EC)",
              "widget-readonly": false,
              "widget-required": false,
              "widget-data-path": "date_of_birth_ec"
            },
            {
              "widget": "number",
              "widget-id": "age",
              "widget-type": "input",
              "widget-label": "Age",
              "widget-readonly": false,
              "widget-required": false,
              "widget-data-path": "age"
            },
            {
              "widget": "select",
              "widget-id": "gender",
              "widget-type": "input",
              "widget-label": "Gender",
              "widget-readonly": false,
              "widget-required": false,
              "widget-data-path": "gender",
              "widget-data-source": {
                "type": "api",
                "method": "POST",
                "params": {
                  "attribute_id": "GENDER"
                },
                "service": "attributes",
                "endpoint": "values",
                "labelKey": "value_display",
                "valueKey": "value_code",
                "page_size": 500
              }
            }
          ],
          "panel-id": "panel_birth_information",
          "panel-orientation": "vertical"
        }
      ],
      "panel-id": "panel_birth_information_main",
      "panel-orientation": "horizontal"
    }
  ],
  "section-id": "birth_information",
  "section-title": "BIRTH INFORMATION",
  "section-editable": true
}

4.fr_farmer_socio_economic_data

{
  "panels": [
    {
      "panels": [
        {
          "widgets": [
            {
              "widget": "boolean",
              "widget-id": "is_household_head",
              "widget-type": "input",
              "widget-label": "Are you a household head?",
              "widget-readonly": false,
              "widget-required": false,
              "widget-data-path": "is_household_head",
              "widget-data-format": {
                "allowUnset": false,
                "booleanControlType": "radio",
                "booleanRepresentation": "yes-no"
              }
            },
            {
              "widget": "select",
              "widget-id": "source_of_income",
              "widget-type": "input",
              "widget-label": "House Hold Income",
              "widget-readonly": false,
              "widget-required": false,
              "widget-data-path": "source_of_income",
              "widget-data-source": {
                "type": "api",
                "method": "POST",
                "params": {
                  "attribute_id": "SOURCE_OF_INCOME"
                },
                "service": "attributes",
                "endpoint": "values",
                "labelKey": "value_display",
                "valueKey": "value_code",
                "page_size": 500
              }
            },
            {
              "widget": "select",
              "widget-id": "education_level",
              "widget-type": "input",
              "widget-label": "Educational Level",
              "widget-readonly": false,
              "widget-required": false,
              "widget-data-path": "education_level",
              "widget-data-source": {
                "type": "api",
                "method": "POST",
                "params": {
                  "attribute_id": "EDUCATION_LEVEL"
                },
                "service": "attributes",
                "endpoint": "values",
                "labelKey": "value_display",
                "valueKey": "value_code",
                "page_size": 500
              }
            },
            {
              "widget": "select",
              "widget-id": "marital_status",
              "widget-type": "input",
              "widget-label": "Marital Status",
              "widget-readonly": false,
              "widget-required": false,
              "widget-data-path": "marital_status",
              "widget-data-source": {
                "type": "api",
                "method": "POST",
                "params": {
                  "attribute_id": "MARITAL_STATUS"
                },
                "service": "attributes",
                "endpoint": "values",
                "labelKey": "value_display",
                "valueKey": "value_code",
                "page_size": 500
              }
            },
            {
              "widget": "boolean",
              "widget-id": "psnp_user",
              "widget-type": "input",
              "widget-label": "PSNP User",
              "widget-readonly": false,
              "widget-required": false,
              "widget-data-path": "psnp_user",
              "widget-data-format": {
                "allowUnset": false,
                "booleanControlType": "checkbox",
                "booleanRepresentation": "yes-no"
              }
            }
          ],
          "panel-id": "panel_social_economic_data",
          "panel-orientation": "vertical"
        }
      ],
      "panel-id": "panel_social_economic_data_main",
      "panel-orientation": "horizontal"
    }
  ],
  "section-id": "social_economic_data",
  "section-title": "SOCIAL ECONOMIC DATA",
  "section-editable": true
}

5.fr_farmer_household_information

{
  "panels": [
    {
      "panels": [
        {
          "widgets": [
            {
              "widget": "number",
              "widget-id": "number_of_males_in_the_family",
              "widget-type": "input",
              "widget-label": "Number Of Males In The family",
              "widget-readonly": false,
              "widget-required": false,
              "widget-data-path": "household.number_of_males_in_the_family"
            },
            {
              "widget": "boolean",
              "widget-id": "father_included",
              "widget-type": "input",
              "widget-label": "Father Included",
              "widget-readonly": false,
              "widget-required": false,
              "widget-data-path": "household.father_included",
              "widget-data-format": {
                "allowUnset": false,
                "booleanControlType": "checkbox",
                "booleanRepresentation": "true-false"
              }
            },
            {
              "widget": "number",
              "widget-id": "number_of_females_in_the_family",
              "widget-type": "input",
              "widget-label": "Number Of Females In The family",
              "widget-readonly": false,
              "widget-required": false,
              "widget-data-path": "household.number_of_females_in_the_family"
            },
            {
              "widget": "boolean",
              "widget-id": "mother_included",
              "widget-type": "input",
              "widget-label": "Mother Included",
              "widget-readonly": false,
              "widget-required": false,
              "widget-data-path": "household.mother_included",
              "widget-data-format": {
                "allowUnset": false,
                "booleanControlType": "checkbox",
                "booleanRepresentation": "true-false"
              }
            },
            {
              "widget": "number",
              "widget-id": "number_of_children_in_the_family",
              "widget-type": "input",
              "widget-label": "Number Of Children In The family",
              "widget-readonly": false,
              "widget-required": false,
              "widget-data-path": "household.number_of_children_in_the_family"
            },
            {
              "widget": "number",
              "widget-id": "family_size",
              "widget-type": "input",
              "widget-label": "Family Size",
              "widget-readonly": true,
              "widget-required": false,
              "widget-data-path": "household.family_size"
            }
          ],
          "panel-id": "panel_household_information",
          "panel-orientation": "vertical"
        }
      ],
      "panel-id": "panel_household_information_main",
      "panel-orientation": "horizontal"
    }
  ],
  "section-id": "household_information",
  "section-title": "HOUSEHOLD INFORMATION",
  "section-editable": true
}

6. fr_farmer_farmer_data

{
  "panels": [
    {
      "panels": [
        {
          "widgets": [
            {
              "widget": "boolean",
              "widget-id": "is_farmer",
              "widget-type": "input",
              "widget-label": "Are you a farmer?",
              "widget-readonly": false,
              "widget-required": false,
              "widget-data-path": "farmer.is_farmer",
              "widget-data-format": {
                "allowUnset": false,
                "booleanControlType": "radio",
                "booleanRepresentation": "yes-no"
              }
            },
            {
              "widget": "select",
              "widget-id": "primary_language",
              "widget-type": "input",
              "widget-label": "Primary Language",
              "widget-readonly": false,
              "widget-required": false,
              "widget-data-path": "farmer.primary_language",
              "widget-data-source": {
                "type": "api",
                "method": "POST",
                "params": {
                  "attribute_id": "PRIMARY_LANGUAGE"
                },
                "service": "attributes",
                "endpoint": "values",
                "labelKey": "value_display",
                "valueKey": "value_code",
                "page_size": 500
              }
            },
            {
              "widget": "select",
              "widget-id": "farming_type",
              "widget-type": "input",
              "widget-label": "Farming Type",
              "widget-readonly": false,
              "widget-required": false,
              "widget-data-path": "farmer.farming_type",
              "widget-data-source": {
                "type": "static",
                "options": [
                  {
                    "label": "Crop Farming",
                    "value": "CROP_FARMING"
                  },
                  {
                    "label": "Livestock Farming",
                    "value": "LIVESTOCK_FARMING"
                  },
                  {
                    "label": "Method Farming",
                    "value": "METHOD_FARMING"
                  }
                ]
              }
            }
          ],
          "panel-id": "panel_farmer_data",
          "panel-orientation": "vertical"
        }
      ],
      "panel-id": "panel_farmer_data_main",
      "panel-orientation": "horizontal"
    }
  ],
  "section-id": "farmer_data",
  "section-title": "FARMER DATA",
  "section-editable": true
}

7. fr_farmer_socio_and_health

{
  "panels": [
    {
      "panels": [
        {
          "widgets": [
            {
              "widget": "select",
              "widget-id": "disabled",
              "widget-type": "input",
              "widget-label": "Are you disabled?",
              "widget-readonly": false,
              "widget-required": false,
              "widget-data-path": "a1a4d25a-1cd4-4356-abac-985a0b3c6bcd.disabled",
              "widget-data-format": {
                "layout": "vertical",
                "sortOptions": false
              },
              "widget-data-source": {
                "type": "static",
                "options": [
                  {
                    "label": "YES",
                    "value": true
                  },
                  {
                    "label": "NO",
                    "value": false
                  }
                ]
              }
            }
          ],
          "panel-id": "panel_health",
          "panel-title": "health_details",
          "panel-orientation": "vertical"
        }
      ],
      "panel-id": "panel_health_main",
      "panel-orientation": "horizontal"
    }
  ],
  "section-id": "farmer_socio_economic_and_health",
  "section-title": "farmer_socio_economic_and_health",
  "section-editable": true,
  "section-supporting-documents": []
}


2. Farmer details tab:


fr_farmer_membership
{
  "panels": [
    {
      "panels": [
        {
          "widgets": [
            {
              "widget": "select",
              "widget-id": "is_primary_cooperative_member",
              "widget-type": "input",
              "widget-label": "Is member of primary cooperative?",
              "widget-readonly": false,
              "widget-required": false,
              "widget-data-path": "495f251c-83a5-4025-a307-1925712c9d0b.is_primary_cooperative_member",
              "widget-data-source": {
                "type": "static",
                "options": [
                  {
                    "label": "YES",
                    "value": true
                  },
                  {
                    "label": "NO",
                    "value": false
                  }
                ]
              }
            },
            {
              "widget": "text",
              "widget-id": "primary_cooperative_name",
              "widget-type": "input",
              "widget-label": "Primary Cooperative",
              "widget-readonly": false,
              "widget-required": false,
              "widget-data-path": "495f251c-83a5-4025-a307-1925712c9d0b.primary_cooperative_name",
              "widget-data-options": {
                "action": "show",
                "condition": {
                  "field": "495f251c-83a5-4025-a307-1925712c9d0b.is_primary_cooperative_member",
                  "value": true,
                  "operator": "equals"
                }
              }
            }
          ],
          "panel-id": "panel_primary_coop",
          "panel-title": "primary_cooperative",
          "panel-orientation": "vertical"
        },
        {
          "widgets": [
            {
              "widget": "select",
              "widget-id": "is_cooperative_union_member",
              "widget-type": "input",
              "widget-label": "Is member of cooperative union",
              "widget-readonly": false,
              "widget-required": false,
              "widget-data-path": "495f251c-83a5-4025-a307-1925712c9d0b.is_cooperative_union_member",
              "widget-data-source": {
                "type": "static",
                "options": [
                  {
                    "label": "YES",
                    "value": true
                  },
                  {
                    "label": "NO",
                    "value": false
                  }
                ]
              }
            },
            {
              "widget": "text",
              "widget-id": "cooperative_union_name",
              "widget-type": "input",
              "widget-label": "Cooperative Union",
              "widget-readonly": false,
              "widget-required": false,
              "widget-data-path": "495f251c-83a5-4025-a307-1925712c9d0b.cooperative_union_name",
              "widget-data-options": {
                "action": "show",
                "condition": {
                  "field": "495f251c-83a5-4025-a307-1925712c9d0b.is_cooperative_union_member",
                  "value": true,
                  "operator": "equals"
                }
              }
            }
          ],
          "panel-id": "panel_coop_union",
          "panel-title": "cooperative_union",
          "panel-orientation": "vertical"
        },
        {
          "widgets": [
            {
              "widget": "select",
              "widget-id": "is_farmer_cluster_member",
              "widget-type": "input",
              "widget-label": "Is member in farmer cluster?",
              "widget-readonly": false,
              "widget-required": false,
              "widget-data-path": "495f251c-83a5-4025-a307-1925712c9d0b.is_farmer_cluster_member",
              "widget-data-source": {
                "type": "static",
                "options": [
                  {
                    "label": "YES",
                    "value": true
                  },
                  {
                    "label": "NO",
                    "value": false
                  }
                ]
              }
            },
            {
              "widget": "select",
              "widget-id": "primary_commodity",
              "widget-type": "input",
              "widget-label": "Primary Commodity",
              "widget-readonly": false,
              "widget-required": false,
              "widget-data-path": "495f251c-83a5-4025-a307-1925712c9d0b.primary_commodity",
              "widget-data-source": {
                "type": "api",
                "method": "POST",
                "params": {
                  "attribute_id": "PRIMARY_COMMODITY"
                },
                "service": "attributes",
                "endpoint": "values",
                "labelKey": "value_display",
                "valueKey": "value_code",
                "page_size": 500
              },
              "widget-data-options": {
                "action": "show",
                "condition": {
                  "field": "495f251c-83a5-4025-a307-1925712c9d0b.is_farmer_cluster_member",
                  "value": true,
                  "operator": "equals"
                }
              }
            },
            {
              "widget": "select",
              "widget-id": "farmer_cluster_role",
              "widget-type": "input",
              "widget-label": "Role In Farmer Cluster",
              "widget-readonly": false,
              "widget-required": false,
              "widget-data-path": "495f251c-83a5-4025-a307-1925712c9d0b.farmer_cluster_role",
              "widget-data-source": {
                "type": "api",
                "method": "POST",
                "params": {
                  "attribute_id": "FARMER_CLUSTER_ROLE"
                },
                "service": "attributes",
                "endpoint": "values",
                "labelKey": "value_display",
                "valueKey": "value_code",
                "page_size": 500
              },
              "widget-data-options": {
                "action": "show",
                "condition": {
                  "field": "495f251c-83a5-4025-a307-1925712c9d0b.is_farmer_cluster_member",
                  "value": true,
                  "operator": "equals"
                }
              }
            }
          ],
          "panel-id": "panel_farmer_cluster",
          "panel-title": "farmer_cluster",
          "panel-orientation": "vertical"
        }
      ],
      "panel-id": "panel_membership_main",
      "panel-orientation": "horizontal"
    }
  ],
  "section-id": "farmer_memberships",
  "section-title": "farmer_memberships",
  "section-editable": true
}

2.fr_farmer_access_to_resource

{
  "panels": [
    {
      "panels": [
        {
          "widgets": [
            {
              "widget": "select",
              "widget-id": "do_you_use_machinery",
              "widget-type": "input",
              "widget-label": "Do you use machinery?",
              "widget-data-path": "a1a4d25a-1cd4-4356-abac-985a0b3c6bcd.do_you_use_machinery",
              "widget-data-source": {
                "type": "static",
                "options": [
                  {
                    "label": "Yes",
                    "value": true
                  },
                  {
                    "label": "No",
                    "value": false
                  }
                ]
              }
            },
            {
              "widget": "select",
              "widget-id": "what_kind_of_machinery_do_you_use",
              "widget-type": "input",
              "widget-label": "What kind of machinery do you use?",
              "widget-data-path": "a1a4d25a-1cd4-4356-abac-985a0b3c6bcd.what_kind_of_machinery_do_you_use",
              "widget-data-source": {
                "type": "api",
                "method": "POST",
                "params": {
                  "attribute_id": "MachineryTypeEnum"
                },
                "service": "attributes",
                "endpoint": "values",
                "labelKey": "value_display",
                "valueKey": "value_code",
                "page_size": 500
              }
            }
          ],
          "panel-id": "panel_column_1",
          "panel-orientation": "vertical"
        }
      ],
      "panel-id": "panel_access_to_resources",
      "panel-orientation": "horizontal"
    }
  ],
  "section-id": "farmer_access_to_resources",
  "section-title": "ACCESS TO RESOURCES",
  "section-editable": true
}

3. fr_farmer_farm_input

{
  "panels": [
    {
      "panels": [
        {
          "widgets": [
            {
              "widget": "select",
              "widget-id": "fertilizer_use",
              "widget-type": "input",
              "widget-label": "Fertilizer Use",
              "widget-data-path": "18df8370-3e9a-493f-aa27-fc1b9e05629c.fertilizer_use",
              "widget-data-source": {
                "type": "static",
                "options": [
                  {
                    "label": "YES",
                    "value": true
                  },
                  {
                    "label": "NO",
                    "value": false
                  }
                ]
              }
            },
            {
              "widget": "select",
              "widget-id": "pesticide_use",
              "widget-type": "input",
              "widget-label": "Pesticide Use",
              "widget-data-path": "18df8370-3e9a-493f-aa27-fc1b9e05629c.pesticide_use",
              "widget-data-source": {
                "type": "static",
                "options": [
                  {
                    "label": "YES",
                    "value": true
                  },
                  {
                    "label": "NO",
                    "value": false
                  }
                ]
              }
            },
            {
              "widget": "select",
              "widget-id": "insecticide_use",
              "widget-type": "input",
              "widget-label": "Insecticide Use",
              "widget-data-path": "18df8370-3e9a-493f-aa27-fc1b9e05629c.insecticide_use",
              "widget-data-source": {
                "type": "static",
                "options": [
                  {
                    "label": "YES",
                    "value": true
                  },
                  {
                    "label": "NO",
                    "value": false
                  }
                ]
              }
            },
            {
              "widget": "select",
              "widget-id": "improved_seed_use",
              "widget-type": "input",
              "widget-label": "Improved Seed Use",
              "widget-data-path": "18df8370-3e9a-493f-aa27-fc1b9e05629c.improved_seed_use",
              "widget-data-source": {
                "type": "static",
                "options": [
                  {
                    "label": "YES",
                    "value": true
                  },
                  {
                    "label": "NO",
                    "value": false
                  }
                ]
              }
            }
          ],
          "panel-id": "vertical_panel_farm_input",
          "panel-orientation": "vertical"
        }
      ],
      "panel-id": "horizontal_panel_farm_input",
      "panel-orientation": "horizontal"
    }
  ],
  "section-id": "farmer_farm_inputs",
  "section-title": "Farm Inputs",
  "section-editable": true
}

4. fr_farmer_financial_services

{
  "panels": [
    {
      "panels": [
        {
          "widgets": [
            {
              "widget": "select",
              "widget-id": "do_you_have_financial_access",
              "widget-type": "input",
              "widget-label": "Do you have financial access",
              "widget-data-path": "do_you_have_financial_access",
              "widget-data-source": {
                "type": "static",
                "options": [
                  {
                    "label": "Yes",
                    "value": true
                  },
                  {
                    "label": "No",
                    "value": false
                  }
                ]
              }
            },
            {
              "widget": "select",
              "widget-id": "what_financial_services_do_you_use",
              "widget-type": "input",
              "widget-label": "Finance Accesses",
              "widget-data-path": "what_financial_services_do_you_use",
              "widget-data-source": {
                "type": "api",
                "method": "POST",
                "params": {
                  "attribute_id": "FinancialServicesEnum"
                },
                "service": "attributes",
                "endpoint": "values",
                "labelKey": "value_display",
                "valueKey": "value_code",
                "page_size": 500
              }
            }
          ],
          "panel-id": "panel_financial_services",
          "panel-orientation": "vertical"
        }
      ],
      "panel-id": "panel_financial_services_main",
      "panel-orientation": "horizontal"
    }
  ],
  "section-id": "farmer_financial_services",
  "section-title": "FINANCIAL SERVICES",
  "section-editable": true
}


3. Land tab


fr_farmer_land
{
  "panels": [
    {
      "panels": [
        {
          "widgets": [
            {
              "widget": "number",
              "widget-id": "total_owned_land",
              "widget-type": "input",
              "widget-label": "Total Owned Land",
              "widget-readonly": false,
              "widget-data-path": "total_owned_land"
            },
            {
              "widget": "number",
              "widget-id": "total_rented_land",
              "widget-type": "input",
              "widget-label": "Total Rented Land",
              "widget-readonly": false,
              "widget-data-path": "total_rented_land"
            },
            {
              "widget": "number",
              "widget-id": "total_crop_sharing_land",
              "widget-type": "input",
              "widget-label": "Total Crop Sharing Land",
              "widget-readonly": false,
              "widget-data-path": "total_crop_sharing_land"
            },
            {
              "widget": "number",
              "widget-id": "total_land_area",
              "widget-type": "input",
              "widget-label": "Total Land Area",
              "widget-readonly": false,
              "widget-data-path": "total_land_area"
            },
            {
              "widget": "select",
              "widget-id": "land_ownership",
              "widget-type": "input",
              "widget-label": "Land Ownership",
              "widget-readonly": false,
              "widget-data-path": "land_ownership",
              "widget-data-source": {
                "type": "static",
                "options": [
                  {
                    "label": "OWNER",
                    "value": "OWNER"
                  },
                  {
                    "label": "TENANT",
                    "value": "TENANT"
                  },
                  {
                    "label": "HYBRID",
                    "value": "HYBRID"
                  }
                ]
              }
            },
            {
              "widget": "table",
              "widget-id": "lands_table",
              "widget-type": "table",
              "widget-label": "lands",
              "widget-readonly": false,
              "widget-data-path": "493153d5-07ef-4743-8efd-07f4099772b9.records",
              "widget-data-columns": [
                {
                  "widget": "select",
                  "column-key": "land_ownership_type",
                  "widget-type": "input",
                  "widget-label": "Ownership Type",
                  "widget-readonly": false,
                  "widget-data-path": "land_ownership_type",
                  "widget-data-source": {
                    "type": "static",
                    "options": [
                      {
                        "label": "OWNER",
                        "value": "OWNER"
                      },
                      {
                        "label": "TENANT",
                        "value": "TENANT"
                      },
                      {
                        "label": "CROP_SHARE",
                        "value": "CROP_SHARE"
                      }
                    ]
                  }
                },
                {
                  "widget": "text",
                  "column-key": "remark",
                  "widget-type": "input",
                  "widget-label": "Remark",
                  "widget-readonly": false,
                  "widget-data-path": "remark"
                },
                {
                  "widget": "number",
                  "column-key": "land_size",
                  "widget-type": "input",
                  "widget-label": "Area In Hectares",
                  "widget-readonly": false,
                  "widget-data-path": "land_size"
                },
                {
                  "widget": "text",
                  "column-key": "land_id",
                  "widget-type": "input",
                  "widget-label": "Land ID",
                  "widget-readonly": false,
                  "widget-data-path": "land_id"
                },
                {
                  "widget": "text",
                  "column-key": "kebele",
                  "widget-type": "input",
                  "widget-label": "Land Kebele",
                  "widget-readonly": false,
                  "widget-data-path": "kebele"
                },
                {
                  "widget": "text",
                  "column-key": "certificate_provider",
                  "widget-type": "input",
                  "widget-label": "Certificate Provider",
                  "widget-readonly": false,
                  "widget-data-path": "certificate_provider"
                },
                {
                  "widget": "file",
                  "column-key": "land_certificate",
                  "widget-type": "input",
                  "widget-label": "Land Certificate",
                  "widget-readonly": false,
                  "widget-data-path": "land_certificate"
                },
                {
                  "widget": "text",
                  "column-key": "soil_fertility",
                  "widget-type": "input",
                  "widget-label": "Soil Fertility",
                  "widget-readonly": false,
                  "widget-data-path": "soil_fertility"
                },
                {
                  "widget": "select",
                  "column-key": "current_land_use",
                  "widget-type": "input",
                  "widget-label": "Current Land Use",
                  "widget-readonly": false,
                  "widget-data-path": "current_land_use",
                  "widget-data-source": {
                    "type": "static",
                    "options": [
                      {
                        "label": "AGRICULTURAL",
                        "value": "AGRICULTURAL"
                      },
                      {
                        "label": "RESIDENTIAL",
                        "value": "RESIDENTIAL"
                      },
                      {
                        "label": "GRAZING",
                        "value": "GRAZING"
                      },
                      {
                        "label": "FOREST",
                        "value": "FOREST"
                      }
                    ]
                  }
                },
                {
                  "widget": "select",
                  "column-key": "means_of_acquisition",
                  "widget-type": "input",
                  "widget-label": "Means Of Acquisition",
                  "widget-readonly": false,
                  "widget-data-path": "means_of_acquisition",
                  "widget-data-source": {
                    "type": "api",
                    "method": "POST",
                    "params": {
                      "attribute_id": "MEANS_OF_ACQUISITION"
                    },
                    "service": "attributes",
                    "endpoint": "values",
                    "labelKey": "value_display",
                    "valueKey": "value_id"
                  }
                },
                {
                  "widget": "number",
                  "column-key": "year_of_acquisition",
                  "widget-type": "input",
                  "widget-label": "Year Of Acquisition",
                  "widget-readonly": false,
                  "widget-data-path": "year_of_acquisition"
                },
                {
                  "widget": "select",
                  "column-key": "integration_status",
                  "widget-type": "input",
                  "widget-label": "Integration Status",
                  "widget-readonly": false,
                  "widget-data-path": "integration_status",
                  "widget-data-source": {
                    "type": "static",
                    "options": [
                      {
                        "label": "VALID",
                        "value": "VALID"
                      },
                      {
                        "label": "INVALID",
                        "value": "INVALID"
                      }
                    ]
                  }
                }
              ],
              "widget-data-add-label": "add_farm",
              "widget-data-operations": {
                "add": true,
                "edit": true,
                "remove": true
              }
            }
          ],
          "panel-id": "vertical_panel_lands",
          "panel-column-span": 3,
          "panel-orientation": "vertical"
        }
      ],
      "panel-id": "horizontal_panel_lands",
      "panel-orientation": "horizontal"
    }
  ],
  "section-id": "farmer_lands",
  "section-title": "farmer_lands",
  "section-editable": true
}

4. Crops

fr_farmer_crops
{
  "panels": [
    {
      "panels": [
        {
          "widgets": [
            {
              "widget": "select",
              "widget-id": "water_source",
              "widget-type": "input",
              "widget-label": "water_source",
              "widget-multi": true,
              "widget-readonly": false,
              "widget-data-path": "water_source",
              "widget-data-source": {
                "type": "api",
                "method": "POST",
                "params": {
                  "attribute_id": "WATER_SOURCE"
                },
                "service": "attributes",
                "endpoint": "values",
                "labelKey": "value_display",
                "valueKey": "value_id"
              }
            },
            {
              "widget": "table",
              "widget-id": "crops_table",
              "widget-type": "table",
              "widget-label": "crops",
              "widget-readonly": false,
              "widget-data-path": "5fa096f8-ffdc-4b0a-ab16-9ca386c23310.records",
              "widget-data-columns": [
                {
                  "widget": "select",
                  "column-key": "commodity",
                  "widget-type": "input",
                  "widget-label": "crop",
                  "widget-readonly": false,
                  "widget-data-path": "commodity",
                  "widget-data-source": {
                    "type": "api",
                    "method": "POST",
                    "params": {
                      "attribute_id": "CROP_COMMODITY"
                    },
                    "service": "attributes",
                    "endpoint": "values",
                    "labelKey": "value_display",
                    "valueKey": "value_id"
                  }
                },
                {
                  "widget": "date",
                  "column-key": "planted_date_gc",
                  "widget-type": "input",
                  "widget-label": "planted_date_gc",
                  "widget-readonly": false,
                  "widget-data-path": "planted_date_gc",
                  "widget-data-format": {
                    "dateFormat": "DD/MM/YYYY",
                    "inputMethod": "picker",
                    "dateConstraint": "past-only"
                  },
                  "widget-data-placeholder": "dd_mm_yyyy"
                },
                {
                  "widget": "date",
                  "column-key": "planted_date_ec",
                  "widget-type": "input",
                  "widget-label": "planted_date_ec",
                  "widget-readonly": false,
                  "widget-data-path": "planted_date_ec",
                  "widget-data-format": {
                    "calendar": "ethiopian",
                    "dateFormat": "DD/MM/YYYY",
                    "inputMethod": "picker",
                    "dateConstraint": "past-only"
                  },
                  "widget-data-placeholder": "dd_mm_yyyy"
                },
                {
                  "widget": "select",
                  "column-key": "season",
                  "widget-type": "input",
                  "widget-label": "season",
                  "widget-readonly": false,
                  "widget-data-path": "season",
                  "widget-data-source": {
                    "type": "static",
                    "options": [
                      {
                        "label": "MEHER",
                        "value": "MEHER"
                      },
                      {
                        "label": "BELG",
                        "value": "BELG"
                      },
                      {
                        "label": "BEGA",
                        "value": "BEGA"
                      }
                    ]
                  }
                }
              ],
              "widget-data-add-label": "add_crop",
              "widget-data-operations": {
                "add": true,
                "edit": true,
                "remove": true
              }
            }
          ],
          "panel-id": "vertical_panel_crops",
          "panel-column-span": 3,
          "panel-orientation": "vertical"
        }
      ],
      "panel-id": "horizontal_panel_crops",
      "panel-orientation": "horizontal"
    }
  ],
  "section-id": "farmer_crops",
  "section-title": "farmer_crops",
  "section-editable": true
}



5. Livestocks tab
1.fr_farmer_livestocks

{
  "panels": [
    {
      "panels": [
        {
          "widgets": [
            {
              "widget": "select",
              "widget-id": "water_source",
              "widget-type": "input",
              "widget-label": "water_source",
              "widget-multi": true,
              "widget-readonly": false,
              "widget-data-path": "water_source",
              "widget-data-source": {
                "type": "api",
                "method": "POST",
                "params": {
                  "attribute_id": "WATER_SOURCE"
                },
                "service": "attributes",
                "endpoint": "values",
                "labelKey": "value_display",
                "valueKey": "value_id"
              }
            },
            {
              "widget": "table",
              "widget-id": "livestock_table",
              "widget-type": "table",
              "widget-label": "livestocks",
              "widget-readonly": false,
              "widget-data-path": "4bcb88a3-fc5e-44d2-abc6-e2c68670c5bb.records",
              "widget-data-columns": [
                {
                  "widget": "select",
                  "column-key": "livestock_type",
                  "widget-type": "input",
                  "widget-label": "livestock_type",
                  "widget-readonly": false,
                  "widget-data-path": "livestock_type",
                  "widget-data-source": {
                    "type": "api",
                    "method": "POST",
                    "params": {
                      "attribute_id": "LIVESTOCK_TYPE"
                    },
                    "service": "attributes",
                    "endpoint": "values",
                    "labelKey": "value_display",
                    "valueKey": "value_id"
                  }
                },
                {
                  "widget": "number",
                  "column-key": "head_count",
                  "widget-type": "input",
                  "widget-label": "number",
                  "widget-readonly": false,
                  "widget-data-path": "head_count"
                }
              ],
              "widget-data-add-label": "add_livestock_record",
              "widget-data-operations": {
                "add": true,
                "edit": true,
                "remove": true
              }
            }
          ],
          "panel-id": "vertical_panel_livestocks",
          "panel-column-span": 3,
          "panel-orientation": "vertical"
        }
      ],
      "panel-id": "horizontal_panel_livestocks",
      "panel-orientation": "horizontal"
    }
  ],
  "section-id": "farmer_livestocks",
  "section-title": "farmer_livestocks",
  "section-editable": true
}

6. IDS

1. fr_farmer_ids

{
  "panels": [
    {
      "panels": [
        {
          "widgets": [
            {
              "widget": "table",
              "widget-id": "ids_table",
              "widget-type": "table",
              "widget-label": "IDs",
              "widget-readonly": false,
              "widget-data-path": "records",
              "widget-data-columns": [
                {
                  "widget": "select",
                  "column-key": "id_type",
                  "widget-type": "input",
                  "widget-label": "ID Type",
                  "widget-readonly": false,
                  "widget-data-path": "id_type",
                  "widget-data-source": {
                    "type": "static",
                    "options": [
                      {
                        "label": "Farmer ODK ACK ID",
                        "value": "FARMER_ODK_ACK_ID"
                      },
                      {
                        "label": "Member ODK ACK ID",
                        "value": "MEMBER_ODK_ACK_ID"
                      },
                      {
                        "label": "RID",
                        "value": "RID"
                      },
                      {
                        "label": "UID",
                        "value": "UID"
                      }
                    ]
                  }
                },
                {
                  "widget": "text",
                  "column-key": "id_number",
                  "widget-type": "input",
                  "widget-label": "ID Number",
                  "widget-readonly": false,
                  "widget-data-path": "id_number"
                },
                {
                  "widget": "date",
                  "column-key": "expiry_date",
                  "widget-type": "input",
                  "widget-label": "Expiry Date",
                  "widget-readonly": false,
                  "widget-data-path": "expiry_date"
                },
                {
                  "widget": "select",
                  "column-key": "status",
                  "widget-type": "input",
                  "widget-label": "Status",
                  "widget-readonly": false,
                  "widget-data-path": "status",
                  "widget-data-source": {
                    "type": "static",
                    "options": [
                      {
                        "label": "VALID",
                        "value": "VALID"
                      },
                      {
                        "label": "INVALID",
                        "value": "INVALID"
                      }
                    ]
                  }
                },
                {
                  "widget": "text",
                  "column-key": "description",
                  "widget-type": "input",
                  "widget-label": "Description",
                  "widget-readonly": false,
                  "widget-data-path": "description"
                }
              ],
              "widget-data-add-label": "add_id",
              "widget-data-operations": {
                "add": true,
                "edit": true,
                "remove": true
              }
            }
          ],
          "panel-id": "vertical_panel_ids",
          "panel-column-span": 3,
          "panel-orientation": "vertical"
        }
      ],
      "panel-id": "horizontal_panel_ids",
      "panel-orientation": "horizontal"
    }
  ],
  "section-id": "farmer_ids",
  "section-title": "IDs",
  "section-editable": true
}


7. Location on map

fr_farmer_map

{
  "panels": [
    {
      "panels": [
        {
          "widgets": [
            {
              "widget": "map",
              "widget-id": "map_location",
              "widget-type": "geopoint",
              "widget-label": "Location On Map",
              "widget-readonly": false,
              "widget-data-path": "map_location"
            }
          ],
          "panel-id": "panel_location_map",
          "panel-orientation": "vertical"
        }
      ],
      "panel-id": "panel_location_map_main",
      "panel-orientation": "horizontal"
    }
  ],
  "section-id": "farmer_maps",
  "section-title": "Location On Map",
  "section-editable": true
}


8. Consent Requests

1. fr_farmer_consent_requests

{
  "panels": [
    {
      "panels": [
        {
          "widgets": [
            {
              "widget": "table",
              "widget-id": "consent_requests",
              "widget-type": "table",
              "widget-label": "Consent Requests",
              "widget-readonly": false,
              "widget-required": false,
              "widget-data-path": "consent_requests",
              "widget-data-columns": [
                {
                  "widget": "text",
                  "column-key": "consent_creation_request",
                  "widget-type": "input",
                  "widget-label": "Consent Creation Request",
                  "widget-readonly": false,
                  "widget-data-path": "consent_creation_request"
                },
                {
                  "widget": "text",
                  "column-key": "partner",
                  "widget-type": "input",
                  "widget-label": "Partner",
                  "widget-readonly": false,
                  "widget-data-path": "partner"
                },
                {
                  "widget": "select",
                  "column-key": "consent_type",
                  "widget-type": "input",
                  "widget-label": "Consent Type",
                  "widget-readonly": false,
                  "widget-data-path": "consent_type",
                  "widget-data-source": {
                    "type": "static",
                    "options": [
                      {
                        "label": "Baseline",
                        "value": "BASELINE"
                      },
                      {
                        "label": "Specific",
                        "value": "SPECIFIC"
                      }
                    ]
                  }
                },
                {
                  "widget": "select",
                  "column-key": "status",
                  "widget-type": "input",
                  "widget-label": "Status",
                  "widget-readonly": false,
                  "widget-data-path": "status",
                  "widget-data-source": {
                    "type": "static",
                    "options": [
                      {
                        "label": "Pending",
                        "value": "PENDING"
                      },
                      {
                        "label": "Approved",
                        "value": "APPROVED"
                      },
                      {
                        "label": "Rejected",
                        "value": "REJECTED"
                      },
                      {
                        "label": "Revoked",
                        "value": "REVOKED"
                      },
                      {
                        "label": "Denied",
                        "value": "DENIED"
                      },
                      {
                        "label": "Expired",
                        "value": "EXPIRED"
                      }
                    ]
                  }
                },
                {
                  "widget": "date",
                  "column-key": "valid_from",
                  "widget-type": "input",
                  "widget-label": "Valid From",
                  "widget-readonly": false,
                  "widget-data-path": "valid_from"
                },
                {
                  "widget": "date",
                  "column-key": "valid_until",
                  "widget-type": "input",
                  "widget-label": "Valid Until",
                  "widget-readonly": false,
                  "widget-data-path": "valid_until"
                },
                {
                  "widget": "date",
                  "column-key": "created_at",
                  "widget-type": "input",
                  "widget-label": "Created At",
                  "widget-readonly": true,
                  "widget-data-path": "created_at"
                }
              ],
              "widget-data-add-label": "Add a line",
              "widget-data-operations": {
                "add": true,
                "edit": true,
                "remove": true
              }
            }
          ],
          "panel-id": "panel_consent_requests",
          "panel-orientation": "vertical"
        }
      ],
      "panel-id": "panel_consent_requests_main",
      "panel-orientation": "horizontal"
    }
  ],
  "section-id": "consent_requests",
  "section-title": "Consent Requests",
  "section-editable": true
}




9. Consent Receipts

fr_farmer_consents_reciepts


{
  "panels": [
    {
      "panels": [
        {
          "widgets": [
            {
              "widget": "table",
              "widget-id": "consent_receipts",
              "widget-type": "table",
              "widget-label": "Consent Receipts",
              "widget-readonly": false,
              "widget-required": false,
              "widget-data-path": "consent_receipts",
              "widget-data-columns": [
                {
                  "widget": "text",
                  "column-key": "consent_request",
                  "widget-type": "input",
                  "widget-label": "Consent Request",
                  "widget-readonly": false,
                  "widget-data-path": "consent_request"
                },
                {
                  "widget": "text",
                  "column-key": "consent_partner",
                  "widget-type": "input",
                  "widget-label": "Consent Partner",
                  "widget-readonly": false,
                  "widget-data-path": "consent_partner"
                },
                {
                  "widget": "select",
                  "column-key": "status",
                  "widget-type": "input",
                  "widget-label": "Status",
                  "widget-readonly": false,
                  "widget-data-path": "status",
                  "widget-data-source": {
                    "type": "static",
                    "options": [
                      {
                        "label": "Pending",
                        "value": "PENDING"
                      },
                      {
                        "label": "Approved",
                        "value": "APPROVED"
                      },
                      {
                        "label": "Rejected",
                        "value": "REJECTED"
                      },
                      {
                        "label": "Revoked",
                        "value": "REVOKED"
                      },
                      {
                        "label": "Denied",
                        "value": "DENIED"
                      },
                      {
                        "label": "Expired",
                        "value": "EXPIRED"
                      }
                    ]
                  }
                },
                {
                  "widget": "text",
                  "column-key": "signature_algorithm",
                  "widget-type": "input",
                  "widget-label": "Signature Algorithm",
                  "widget-readonly": false,
                  "widget-data-path": "signature_algorithm"
                },
                {
                  "widget": "date",
                  "column-key": "signed_at",
                  "widget-type": "input",
                  "widget-label": "Signed At",
                  "widget-readonly": false,
                  "widget-data-path": "signed_at"
                }
              ],
              "widget-data-add-label": "Add a record",
              "widget-data-operations": {
                "add": true,
                "edit": true,
                "remove": true
              }
            }
          ],
          "panel-id": "panel_consent_receipts",
          "panel-orientation": "vertical"
        }
      ],
      "panel-id": "panel_consent_receipts_main",
      "panel-orientation": "horizontal"
    }
  ],
  "section-id": "consent_receipts",
  "section-title": "Consent Receipts",
  "section-editable": true
}




