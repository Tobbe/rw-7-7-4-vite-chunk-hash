import{g as d,d as i,t as a,a as n,j as e}from"./index-cd9d3ce3.js";import{t as c}from"./formatters-f3197858.js";const o=d`
  mutation DeleteContactMutation($id: Int!) {
    deleteContact(id: $id) {
      id
    }
  }
`,h=({contact:t})=>{const[r]=i.useMutation(o,{onCompleted:()=>{a.toast.success("Contact deleted"),n.navigate(n.routes.contacts())},onError:s=>{a.toast.error(s.message)}}),l=s=>{confirm("Are you sure you want to delete contact "+s+"?")&&r({variables:{id:s}})};return e.jsxs(e.Fragment,{children:[e.jsxs("div",{className:"rw-segment",children:[e.jsx("header",{className:"rw-segment-header",children:e.jsxs("h2",{className:"rw-heading rw-heading-secondary",children:["Contact ",t.id," Detail"]})}),e.jsx("table",{className:"rw-table",children:e.jsxs("tbody",{children:[e.jsxs("tr",{children:[e.jsx("th",{children:"Id"}),e.jsx("td",{children:t.id})]}),e.jsxs("tr",{children:[e.jsx("th",{children:"Name"}),e.jsx("td",{children:t.name})]}),e.jsxs("tr",{children:[e.jsx("th",{children:"Email"}),e.jsx("td",{children:t.email})]}),e.jsxs("tr",{children:[e.jsx("th",{children:"Message"}),e.jsx("td",{children:t.message})]}),e.jsxs("tr",{children:[e.jsx("th",{children:"Created at"}),e.jsx("td",{children:c(t.createdAt)})]})]})})]}),e.jsxs("nav",{className:"rw-button-group",children:[e.jsx(n.Link,{to:n.routes.editContact({id:t.id}),className:"rw-button rw-button-blue",children:"Edit"}),e.jsx("button",{type:"button",className:"rw-button rw-button-red",onClick:()=>l(t.id),children:"Delete"})]})]})},x=d`
  query FindContactById($id: Int!) {
    contact: contact(id: $id) {
      id
      name
      email
      message
      createdAt
    }
  }
`,m=()=>e.jsx("div",{children:"Loading..."}),j=()=>e.jsx("div",{children:"Contact not found"}),u=({error:t})=>e.jsx("div",{className:"rw-cell-error",children:t==null?void 0:t.message}),C=({contact:t})=>e.jsx(h,{contact:t}),g=i.createCell({QUERY:x,Loading:m,Empty:j,Failure:u,Success:C,displayName:"ContactCell"}),N=({id:t})=>e.jsx(g,{id:t});export{N as default};
