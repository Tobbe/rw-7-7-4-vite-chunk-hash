import{g as l,d as n,t as d,j as t,a as i}from"./index-cd9d3ce3.js";import{a as r,t as h}from"./formatters-f3197858.js";const u=l`
  mutation DeletePostMutation($id: Int!) {
    deletePost(id: $id) {
      id
    }
  }
`,x=({posts:s})=>{const[o]=n.useMutation(u,{onCompleted:()=>{d.toast.success("Post deleted")},onError:e=>{d.toast.error(e.message)},refetchQueries:[{query:a}],awaitRefetchQueries:!0}),c=e=>{confirm("Are you sure you want to delete post "+e+"?")&&o({variables:{id:e}})};return t.jsx("div",{className:"rw-segment rw-table-wrapper-responsive",children:t.jsxs("table",{className:"rw-table",children:[t.jsx("thead",{children:t.jsxs("tr",{children:[t.jsx("th",{children:"Id"}),t.jsx("th",{children:"Title"}),t.jsx("th",{children:"Body"}),t.jsx("th",{children:"Author id"}),t.jsx("th",{children:"Created at"}),t.jsx("th",{children:" "})]})}),t.jsx("tbody",{children:s.map(e=>t.jsxs("tr",{children:[t.jsx("td",{children:r(e.id)}),t.jsx("td",{children:r(e.title)}),t.jsx("td",{children:r(e.body)}),t.jsx("td",{children:r(e.authorId)}),t.jsx("td",{children:h(e.createdAt)}),t.jsx("td",{children:t.jsxs("nav",{className:"rw-table-actions",children:[t.jsx(i.Link,{to:i.routes.post({id:e.id}),title:"Show post "+e.id+" detail",className:"rw-button rw-button-small",children:"Show"}),t.jsx(i.Link,{to:i.routes.editPost({id:e.id}),title:"Edit post "+e.id,className:"rw-button rw-button-small rw-button-blue",children:"Edit"}),t.jsx("button",{type:"button",title:"Delete post "+e.id,className:"rw-button rw-button-small rw-button-red",onClick:()=>c(e.id),children:"Delete"})]})})]},e.id))})]})})},a=l`
  query FindPosts {
    posts {
      id
      title
      body
      authorId
      createdAt
    }
  }
`,j=()=>t.jsx("div",{children:"Loading..."}),m=()=>t.jsxs("div",{className:"rw-text-center",children:["No posts yet. ",t.jsx(i.Link,{to:i.routes.newPost(),className:"rw-link",children:"Create one?"})]}),w=({error:s})=>t.jsx("div",{className:"rw-cell-error",children:s==null?void 0:s.message}),b=({posts:s})=>t.jsx(x,{posts:s}),P=n.createCell({QUERY:a,Loading:j,Empty:m,Failure:w,Success:b,displayName:"PostsCell"}),E=()=>t.jsx(P,{});export{E as default};
