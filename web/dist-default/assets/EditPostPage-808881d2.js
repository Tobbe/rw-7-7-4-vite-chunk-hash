import{g as i,d as o,j as s,t as a,a as d}from"./index-cd9d3ce3.js";import{P as m}from"./PostForm-bdcd44bb.js";import"./index-7e977eec.js";const p=i`
  query EditPostById($id: Int!) {
    post: post(id: $id) {
      id
      title
      body
      authorId
      createdAt
    }
  }
`,P=i`
  mutation UpdatePostMutation($id: Int!, $input: UpdatePostInput!) {
    updatePost(id: $id, input: $input) {
      id
      title
      body
      authorId
      createdAt
    }
  }
`,g=()=>s.jsx("div",{children:"Loading..."}),h=({error:t})=>s.jsx("div",{className:"rw-cell-error",children:t==null?void 0:t.message}),x=({post:t})=>{const[n,{loading:r,error:c}]=o.useMutation(P,{onCompleted:()=>{a.toast.success("Post updated"),d.navigate(d.routes.posts())},onError:e=>{a.toast.error(e.message)}}),l=(e,u)=>{n({variables:{id:u,input:e}})};return s.jsxs("div",{className:"rw-segment",children:[s.jsx("header",{className:"rw-segment-header",children:s.jsxs("h2",{className:"rw-heading rw-heading-secondary",children:["Edit Post ",t==null?void 0:t.id]})}),s.jsx("div",{className:"rw-segment-main",children:s.jsx(m,{post:t,onSave:l,error:c,loading:r})})]})},j=o.createCell({QUERY:p,Loading:g,Failure:h,Success:x,displayName:"EditPostCell"}),N=({id:t})=>s.jsx(j,{id:t});export{N as default};
