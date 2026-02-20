import{g as t,d as a,j as e,A as l}from"./index-cd9d3ce3.js";const n=t`
  query FindAuthorQuery($id: Int!) {
    author: user(id: $id) {
      email
      fullName
    }
  }
`,i=()=>e.jsx("span",{children:"Loading..."}),d=()=>e.jsx("span",{children:"Empty"}),c=({error:s})=>e.jsxs("span",{style:{color:"red"},children:["Error: ",s==null?void 0:s.message]}),o=({author:s})=>e.jsx("span",{className:"author-cell",children:e.jsx(l,{author:s})}),r=a.createCell({QUERY:n,Loading:i,Empty:d,Failure:c,Success:o,displayName:"AuthorCell"}),m=t`
  query FindWaterfallBlogPostQuery($id: Int!) {
    waterfallBlogPost: post(id: $id) {
      id
      title
      body
      authorId
      createdAt
    }
  }
`,h=()=>e.jsx("div",{children:"Loading..."}),u=()=>e.jsx("div",{children:"Empty"}),x=({error:s})=>e.jsxs("div",{style:{color:"red"},children:["Error: ",s==null?void 0:s.message]}),y=({waterfallBlogPost:s})=>e.jsx("article",{children:s&&e.jsxs(e.Fragment,{children:[e.jsxs("header",{className:"mt-4",children:[e.jsxs("p",{className:"text-sm",children:[new Intl.DateTimeFormat("en-US",{year:"numeric",month:"long",day:"numeric"}).format(new Date(s.createdAt))," ","- By: ",e.jsx(r,{id:s.authorId})]}),e.jsx("h2",{className:"mt-2 text-xl font-semibold",children:s.title})]}),e.jsx("div",{className:"mb-4 mt-2 font-light text-gray-900",children:s.body})]})}),j=a.createCell({QUERY:m,Loading:h,Empty:u,Failure:x,Success:y,displayName:"WaterfallBlogPostCell"}),g=({id:s})=>e.jsx(j,{id:s});export{g as default};
