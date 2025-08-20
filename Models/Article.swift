import Foundation

struct Article: Codable, Identifiable {
    let id = UUID()          // Unique ID for SwiftUI List
    let title: String
    let author: String?
    let urlToImage: String?  // Thumbnail URL
    
    enum CodingKeys: String, CodingKey {
        case title, author, urlToImage
    }
}
