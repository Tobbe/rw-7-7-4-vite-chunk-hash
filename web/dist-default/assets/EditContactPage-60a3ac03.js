import{g as i,d,j as a,t as s,a as n}from"./index-cd9d3ce3.js";import{C as u}from"./ContactForm-aeb7bcae.js";import"./index-7e977eec.js";const C=i`
  query EditContactById($id: Int!) {
    contact: contact(id: $id) {
      id
      name
      email
      message
      createdAt
    }
  }
`,p=i`
  mutation UpdateContactMutation($id: Int!, $input: UpdateContactInput!) {
    updateContact(id: $id, input: $input) {
      id
      name
      email
      message
      createdAt
    }
  }
`,g=()=>a.jsx("div",{children:"Loading..."}),x=({error:t})=>a.jsx("div",{className:"rw-cell-error",children:t==null?void 0:t.message}),h=({contact:t})=>{const[o,{loading:c,error:r}]=d.useMutation(p,{onCompleted:()=>{s.toast.success("Contact updated"),n.navigate(n.routes.contacts())},onError:e=>{s.toast.error(e.message)}}),l=(e,m)=>{o({variables:{id:m,input:e}})};return a.jsxs("div",{className:"rw-segment",children:[a.jsx("header",{className:"rw-segment-header",children:a.jsxs("h2",{className:"rw-heading rw-heading-secondary",children:["Edit Contact ",t==null?void 0:t.id]})}),a.jsx("div",{className:"rw-segment-main",children:a.jsx(u,{contact:t,onSave:l,error:r,loading:c})})]})},j=d.createCell({QUERY:C,Loading:g,Failure:x,Success:h,displayName:"EditContactCell"}),w=({id:t})=>a.jsx(j,{id:t});export{w as default};
