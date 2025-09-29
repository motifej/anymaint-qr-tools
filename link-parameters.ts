export default {
  "title": "Plugin Parameters",
  "fields": [
    {
      "type": "text",
      "name": "firstName",
      "label": "First Name",
      "defaultValue": "Demo",
      "placeholder": "Enter your first name",
      "minLength": 3,
      "required": true
    },
    {
      "type": "date",
      "name": "launchdate",
      "label": "Launch Date",
      "placeholder": "Enter current date",
    },
    {
      "type": "file",
      "name": "excelFile",
      "label": "Excel File",
      "accept": ".xlsx,.xls"
    },
  
    // {
    //   "type": "email",
    //   "name": "email",
    //   "label": "Email",
    //   "placeholder": "Enter your email",
    //   "required": true
    // },
  
    // {
    //   "type": "select",
    //   "name": "role",
    //   "label": "Role",
    //   "options": [
    //     { "label": "User", "value": "user" },
    //     { "label": "Admin", "value": "admin" }
    //   ],
    // },
    {
      "type": "checkbox",
      "name": "terms",
      "label": "I accept the terms and conditions"
    }
  ]
}