import{g as r,d as l,t as i,j as e,a as n}from"./index-cd9d3ce3.js";import{a,t as h}from"./formatters-f3197858.js";const u=r`
  mutation DeleteContactMutation($id: Int!) {
    deleteContact(id: $id) {
      id
    }
  }
`,m=({contacts:s})=>{const[c]=l.useMutation(u,{onCompleted:()=>{i.toast.success("Contact deleted")},onError:t=>{i.toast.error(t.message)},refetchQueries:[{query:d}],awaitRefetchQueries:!0}),o=t=>{confirm("Are you sure you want to delete contact "+t+"?")&&c({variables:{id:t}})};return e.jsx("div",{className:"rw-segment rw-table-wrapper-responsive",children:e.jsxs("table",{className:"rw-table",children:[e.jsx("thead",{children:e.jsxs("tr",{children:[e.jsx("th",{children:"Id"}),e.jsx("th",{children:"Name"}),e.jsx("th",{children:"Email"}),e.jsx("th",{children:"Message"}),e.jsx("th",{children:"Created at"}),e.jsx("th",{children:" "})]})}),e.jsx("tbody",{children:s.map(t=>e.jsxs("tr",{children:[e.jsx("td",{children:a(t.id)}),e.jsx("td",{children:a(t.name)}),e.jsx("td",{children:a(t.email)}),e.jsx("td",{children:a(t.message)}),e.jsx("td",{children:h(t.createdAt)}),e.jsx("td",{children:e.jsxs("nav",{className:"rw-table-actions",children:[e.jsx(n.Link,{to:n.routes.contact({id:t.id}),title:"Show contact "+t.id+" detail",className:"rw-button rw-button-small",children:"Show"}),e.jsx(n.Link,{to:n.routes.editContact({id:t.id}),title:"Edit contact "+t.id,className:"rw-button rw-button-small rw-button-blue",children:"Edit"}),e.jsx("button",{type:"button",title:"Delete contact "+t.id,className:"rw-button rw-button-small rw-button-red",onClick:()=>o(t.id),children:"Delete"})]})})]},t.id))})]})})},d=r`
  query FindContacts {
    contacts {
      id
      name
      email
      message
      createdAt
    }
  }
`,x=()=>e.jsx("div",{children:"Loading..."}),j=()=>e.jsxs("div",{className:"rw-text-center",children:["No contacts yet. ",e.jsx(n.Link,{to:n.routes.newContact(),className:"rw-link",children:"Create one?"})]}),w=({error:s})=>e.jsx("div",{className:"rw-cell-error",children:s==null?void 0:s.message}),C=({contacts:s})=>e.jsx(m,{contacts:s}),b=l.createCell({QUERY:d,Loading:x,Empty:j,Failure:w,Success:C,displayName:"ContactsCell"}),g=()=>e.jsx(b,{});export{g as default};
