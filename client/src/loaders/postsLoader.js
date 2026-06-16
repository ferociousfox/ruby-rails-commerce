const postsEndpoint = 'http://localhost:3000/posts.json'

export async function postsLoader() {
  const response = await fetch(postsEndpoint)

  if(!response.ok) console.log('fail')

  return response.json()
}

export async function postsAction({ request }) {
  const formData = await request.formData()
  const postData = {
    post: {
      title: formData.get("title"),
      body: formData.get("body"),
    }
  };

  const response = await fetch(postsEndpoint, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Accept': 'application/json'
    },
    body: JSON.stringify(postData),
  });
  
  if(!response.ok) console.log('POST fail')

  return null;
}