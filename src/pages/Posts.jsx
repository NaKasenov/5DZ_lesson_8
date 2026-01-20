import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { List, Card, Spin, Space } from 'antd';
import { Link } from 'react-router-dom';

const Posts = () => {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    axios.get('https://dummyjson.com/posts?limit=5')
      .then(res => {
        setPosts(res.data.posts);
        setLoading(false);
      })
      .catch(err => {
        console.error(err);
        setLoading(false);
      });
  }, []);

  if (loading) {
    return (
      <div style={{ textAlign: 'center', padding: '50px' }}>
        <Spin size="large" />
        <div style={{ marginTop: '10px' }}>Загрузка постов...</div>
      </div>
    );
  }

  return (
    <div>
      <h2 style={{ marginBottom: '20px' }}>Список публикаций</h2>
      <List
        grid={{ gutter: 16, column: 1 }}
        dataSource={posts}
        renderItem={(item) => (
          <List.Item>
            <Card title={item.title}>
              <p>{item.body.substring(0, 150)}...</p>
              <Link to={`/posts/${item.id}`}>Читать далее</Link>
            </Card>
          </List.Item>
        )}
      />
    </div>
  );
};

export default Posts;