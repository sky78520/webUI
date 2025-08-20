
import { useEffect, useState } from "react";

const GitHubSearch = () => {
  const [repos, setRepos] = useState([]);

  useEffect(() => {
    // ✅ GitHub API 호출 (react 검색)
    fetch("https://api.github.com/search/repositories?q=react")
      .then((res) => res.json())
      .then((data) => {
        // 🔹 full_name과 html_url만 추출
        const repoList = data.items.map(repo => ({
          name: repo.full_name,
          url: repo.html_url
        }));
        setRepos(repoList);
      })
      .catch(err => console.error("GitHub API 오류:", err));
  }, []);

  return (
    <div>
      <h3>📦 GitHub 리포지토리 검색 결과</h3>
      <ul>
        {repos.map((repo, idx) => (
          <li key={idx}>
            <a href={repo.url} target="_blank" rel="noreferrer">
              {repo.name}
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default GitHubSearch;
