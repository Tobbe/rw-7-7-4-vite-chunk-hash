import{g as i,d,t as e,a as s,j as t}from"./index-cd9d3ce3.js";import{C as m}from"./ContactForm-aeb7bcae.js";import"./index-7e977eec.js";const C=i`
  mutation CreateContactMutation($input: CreateContactInput!) {
    createContact(input: $input) {
      id
    }
  }
`,u=()=>{const[n,{loading:r,error:o}]=d.useMutation(C,{onCompleted:()=>{e.toast.success("Contact created"),s.navigate(s.routes.contacts())},onError:a=>{e.toast.error(a.message)}}),c=a=>{n({variables:{input:a}})};return t.jsxs("div",{className:"rw-segment",children:[t.jsx("header",{className:"rw-segment-header",children:t.jsx("h2",{className:"rw-heading rw-heading-secondary",children:"New Contact"})}),t.jsx("div",{className:"rw-segment-main",children:t.jsx(m,{onSave:c,loading:r,error:o})})]})},x=()=>t.jsx(u,{});export{x as default};
