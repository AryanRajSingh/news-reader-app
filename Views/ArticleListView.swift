import SwiftUI

struct ArticleListView: View {
    @StateObject private var newsService = NewsService()
    
    var body: some View {
        NavigationView {
            List(newsService.articles) { article in
                HStack {
                    if let urlString = article.urlToImage,
                       let url = URL(string: urlString) {
                        AsyncImage(url: url) { image in
                            image.resizable()
                        } placeholder: {
                            Color.gray
                        }
                        .frame(width: 60, height: 60)
                        .cornerRadius(8)
                    }
                    
                    VStack(alignment: .leading) {
                        Text(article.title)
                            .font(.headline)
                        Text(article.author ?? "Unknown author")
                            .font(.subheadline)
                            .foregroundColor(.secondary)
                    }
                }
                .padding(.vertical, 5)
            }
            .navigationTitle("Top News")
            .onAppear {
                newsService.fetchArticles()
            }
        }
    }
}
