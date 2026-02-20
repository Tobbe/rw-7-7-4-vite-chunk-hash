import{g as e,d as o,j as t,B as l}from"./index-cd9d3ce3.js";const i=e`
  query FindBlogPostQuery($id: Int!) {
    blogPost: post(id: $id) {
      id
      title
      body
      author {
        email
        fullName
      }
      createdAt
    }
  }
`,a=()=>t.jsx("div",{children:"Loading..."}),d=()=>t.jsx("div",{children:"Empty"}),n=({error:s})=>t.jsxs("div",{style:{color:"red"},children:["Error: ",s==null?void 0:s.message]}),c=({blogPost:s})=>t.jsx(l,{blogPost:s}),g=o.createCell({QUERY:i,Loading:a,Empty:d,Failure:n,Success:c,displayName:"BlogPostCell"}),m=({id:s})=>t.jsxs(t.Fragment,{children:[t.jsx(o.Metadata,{title:`Post ${s}`,description:`Description ${s}`,og:!0}),t.jsx(g,{id:s})]});export{m as default};
