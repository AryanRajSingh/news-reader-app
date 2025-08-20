import Foundation

class NewsService: ObservableObject {
    @Published var articles = [Article]()
    
    private let apiKey = "YOUR_NEWSAPI_API_KEY"
    private let urlString = "https://newsapi.org/v2/top-headlines?country=us&apiKey="
    
    func fetchArticles() {
        guard let url = URL(string: urlString + apiKey) else {
            print("Invalid URL")
            return
        }
        
        let task = URLSession.shared.dataTask(with: url) { data, response, error in
            if let error = error {
                print("Error fetching articles: \(error)")
                return
            }
            
            guard let data = data else {
                print("No data in response")
                return
            }
            
            do {
                let decoder = JSONDecoder()
                let response = try decoder.decode(NewsResponse.self, from: data)
                
                DispatchQueue.main.async {
                    self.articles = response.articles
                }
            } catch {
                print("Error decoding JSON: \(error)")
            }
        }
        task.resume()
    }
}

// Helper struct to decode the API response root
struct NewsResponse: Codable {
    let articles: [Article]
}
