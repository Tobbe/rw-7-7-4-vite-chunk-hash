import{g as c,d,t as e,a,j as s}from"./index-cd9d3ce3.js";import{P as m}from"./PostForm-bdcd44bb.js";import"./index-7e977eec.js";const u=c`
  mutation CreatePostMutation($input: CreatePostInput!) {
    createPost(input: $input) {
      id
    }
  }
`,l=()=>{const[r,{loading:o,error:n}]=d.useMutation(u,{onCompleted:()=>{e.toast.success("Post created"),a.navigate(a.routes.posts())},onError:t=>{e.toast.error(t.message)}}),i=t=>{r({variables:{input:t}})};return s.jsxs("div",{className:"rw-segment",children:[s.jsx("header",{className:"rw-segment-header",children:s.jsx("h2",{className:"rw-heading rw-heading-secondary",children:"New Post"})}),s.jsx("div",{className:"rw-segment-main",children:s.jsx(m,{onSave:i,loading:o,error:n})})]})},x=()=>s.jsx(l,{});export{x as default};
