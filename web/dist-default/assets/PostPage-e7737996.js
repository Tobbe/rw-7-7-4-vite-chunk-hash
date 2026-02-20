import{g as r,d as i,t as n,a as d,j as t}from"./index-cd9d3ce3.js";import{t as a}from"./formatters-f3197858.js";const c=r`
  mutation DeletePostMutation($id: Int!) {
    deletePost(id: $id) {
      id
    }
  }
`,h=({post:e})=>{const[l]=i.useMutation(c,{onCompleted:()=>{n.toast.success("Post deleted"),d.navigate(d.routes.posts())},onError:s=>{n.toast.error(s.message)}}),o=s=>{confirm("Are you sure you want to delete post "+s+"?")&&l({variables:{id:s}})};return t.jsxs(t.Fragment,{children:[t.jsxs("div",{className:"rw-segment",children:[t.jsx("header",{className:"rw-segment-header",children:t.jsxs("h2",{className:"rw-heading rw-heading-secondary",children:["Post ",e.id," Detail"]})}),t.jsx("table",{className:"rw-table",children:t.jsxs("tbody",{children:[t.jsxs("tr",{children:[t.jsx("th",{children:"Id"}),t.jsx("td",{children:e.id})]}),t.jsxs("tr",{children:[t.jsx("th",{children:"Title"}),t.jsx("td",{children:e.title})]}),t.jsxs("tr",{children:[t.jsx("th",{children:"Body"}),t.jsx("td",{children:e.body})]}),t.jsxs("tr",{children:[t.jsx("th",{children:"Author id"}),t.jsx("td",{children:e.authorId})]}),t.jsxs("tr",{children:[t.jsx("th",{children:"Created at"}),t.jsx("td",{children:a(e.createdAt)})]})]})})]}),t.jsxs("nav",{className:"rw-button-group",children:[t.jsx(d.Link,{to:d.routes.editPost({id:e.id}),className:"rw-button rw-button-blue",children:"Edit"}),t.jsx("button",{type:"button",className:"rw-button rw-button-red",onClick:()=>o(e.id),children:"Delete"})]})]})},x=r`
  query FindPostById($id: Int!) {
    post: post(id: $id) {
      id
      title
      body
      authorId
      createdAt
    }
  }
`,j=()=>t.jsx("div",{children:"Loading..."}),u=()=>t.jsx("div",{children:"Post not found"}),m=({error:e})=>t.jsx("div",{className:"rw-cell-error",children:e==null?void 0:e.message}),g=({post:e})=>t.jsx(h,{post:e}),b=i.createCell({QUERY:x,Loading:j,Empty:u,Failure:m,Success:g,displayName:"PostCell"}),y=({id:e})=>t.jsx(b,{id:e});export{y as default};
