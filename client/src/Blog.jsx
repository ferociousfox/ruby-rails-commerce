import { useEffect, useRef } from 'react';
import { useLoaderData, Form, useNavigation } from 'react-router-dom';

import './App.css'

export default function Blog() {
  const posts = useLoaderData();
  const navigation = useNavigation();
  const formRef = useRef(null);

  // Check if the submission has completed and the router is idle
  const isDone = navigation.state === "idle";
  // Disable button text while the Rails database request completes
  const isSubmitting = navigation.state === "submitting";

  useEffect(() => {
    if (isDone) {
      formRef.current?.reset(); // Clears all native inputs
    }
  }, [isDone]);



  return (
    <>
      <section id="center">
        {posts.length && posts.map(post => (
          <div key={post.body}>
            <h3>{post.title}</h3>
            <p>{post.body}</p>
          </div>
        ))}

        <div style={{ background: '#f9f9f9', padding: '20px', borderRadius: '5px', marginBottom: '30px' }}>
          <h3>Add New Post</h3>
          <Form method="post" style={{ display: 'flex', flexDirection: 'column', gap: '10px' }} ref={formRef}>
            <input
              type="text"
              name="title"
              placeholder="Post Title"
              required
              style={{ padding: '8px' }}
            />
            <textarea
              name="body"
              placeholder="Post content..."
              required
              rows="4"
              style={{ padding: '8px' }}
            />
            <button
              type="submit"
              disabled={isSubmitting}
              style={{ padding: '10px', background: '#007bff', color: '#fff', border: 'none', borderRadius: '3px', cursor: 'pointer' }}
            >
              {isSubmitting ? "Saving to Rails..." : "Submit Post"}
            </button>
          </Form>
        </div>
      </section>
    </>
  )
}