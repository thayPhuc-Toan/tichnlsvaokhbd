
export const DISABILITY_OPTIONS = [
  "Khuyết tật vận động",
  "Khuyết tật nghe",
  "Khuyết tật nói",
  "Khuyết tật nhìn",
  "Khuyết tật thần kinh",
  "Khuyết tật tâm thần",
  "Khuyết tật trí tuệ",
  "Khuyết tật tự kỷ",
  "Khuyết tật khác",
  "Khuyết tật chung"
];

export const NLS_COMPONENT_OPTIONS = [
  { code: "1.1", label: "1.1. Duyệt, tìm kiếm và lọc dữ liệu, thông tin và nội dung số" },
  { code: "1.2", label: "1.2. Đánh giá dữ liệu, thông tin và nội dung số" },
  { code: "1.3", label: "1.3. Quản lý dữ liệu, thông tin và nội dung số" },
  { code: "2.1", label: "2.1. Tương tác thông qua công nghệ số" },
  { code: "2.2", label: "2.2. Chia sẻ thông tin và nội dung thông qua công nghệ số" },
  { code: "2.3", label: "2.3. Sử dụng công nghệ số để thực hiện trách nhiệm công dân" },
  { code: "2.4", label: "2.4. Hợp tác thông qua công nghệ số" },
  { code: "2.5", label: "2.5. Quy tắc ứng xử trên mạng" },
  { code: "2.6", label: "2.6. Quản lý danh tính số" },
  { code: "3.1", label: "3.1. Phát triển nội dung số" },
  { code: "3.2", label: "3.2. Tích hợp và tạo lập lại nội dung số" },
  { code: "3.3", label: "3.3. Thực thi bản quyền và giấy phép" },
  { code: "3.4", label: "3.4. Lập trình" },
  { code: "4.1", label: "4.1. Bảo vệ thiết bị" },
  { code: "4.2", label: "4.2. Bảo vệ dữ liệu cá nhân và quyền riêng tư" },
  { code: "4.3", label: "4.3. Bảo vệ sức khỏe và an sinh số" },
  { code: "4.4", label: "4.4. Bảo vệ môi trường" },
  { code: "5.1", label: "5.1. Giải quyết các vấn đề kỹ thuật" },
  { code: "5.2", label: "5.2. Xác định nhu cầu và giải pháp công nghệ" },
  { code: "5.3", label: "5.3. Sử dụng sáng tạo công nghệ số" },
  { code: "5.4", label: "5.4. Xác định các vấn đề cần cải thiện về NLS" },
  { code: "6.1", label: "6.1. Hiểu biết về trí tuệ nhân tạo" },
  { code: "6.2", label: "6.2. Sử dụng trí tuệ nhân tạo" },
  { code: "6.3", label: "6.3. Đánh giá trí tuệ nhân tạo" },
];

export const NLS_LEVEL_DETAILS: Record<string, { code: string; desc: string; grade: string }[]> = {
  "1.1": [
    { code: "CB1a", desc: "Xác định được nhu cầu thông tin, tìm kiếm dữ liệu, thông tin và nội dung thông qua tìm kiếm đơn giản trong môi trường số.", grade: "Lớp 1, 2, 3" },
    { code: "CB1b", desc: "Tìm được cách truy cập những dữ liệu, thông tin và nội dung này cũng như điều hướng giữa chúng.", grade: "Lớp 1, 2, 3" },
    { code: "CB1c", desc: "Xác định được các chiến lược tìm kiếm đơn giản.", grade: "Lớp 1, 2, 3" },
    { code: "CB2a", desc: "Xác định được nhu cầu thông tin.", grade: "Lớp 4, 5" },
    { code: "CB2b", desc: "Tìm được dữ liệu, thông tin và nội dung thông qua tìm kiếm đơn giản trong môi trường số.", grade: "Lớp 4, 5" },
    { code: "CB2c", desc: "Tìm được cách truy cập những dữ liệu, thông tin và nội dung này cũng như điều hướng giữa chúng.", grade: "Lớp 4, 5" },
    { code: "CB2d", desc: "Xác định được các chiến lược tìm kiếm đơn giản.", grade: "Lớp 4, 5" },
    { code: "TC1a", desc: "Giải thích được nhu cầu thông tin.", grade: "Lớp 6, 7" },
    { code: "TC1b", desc: "Thực hiện được rõ ràng và theo quy trình các tìm kiếm để tìm dữ liệu, thông tin và nội dung trong môi trường số.", grade: "Lớp 6, 7" },
    { code: "TC1c", desc: "Giải thích được cách truy cập và điều hướng các kết quả tìm kiếm.", grade: "Lớp 6, 7" },
    { code: "TC1d", desc: "Giải thích được rõ ràng và theo quy trình chiến lược tìm kiếm.", grade: "Lớp 6, 7" },
    { code: "TC2a", desc: "Minh họa được nhu cầu thông tin.", grade: "Lớp 8, 9" },
    { code: "TC2b", desc: "Tổ chức được tìm kiếm dữ liệu, thông tin và nội dung trong môi trường số.", grade: "Lớp 8, 9" },
    { code: "TC2c", desc: "Mô tả được cách truy cập những dữ liệu, thông tin và nội dung này cũng như điều hướng giữa chúng.", grade: "Lớp 8, 9" },
    { code: "TC2d", desc: "Tổ chức được các chiến lược tìm kiếm.", grade: "Lớp 8, 9" },
    { code: "NC1a", desc: "Đáp ứng được nhu cầu thông tin.", grade: "Lớp 10, 11, 12" },
    { code: "NC1b", desc: "Áp dụng được kỹ thuật tìm kiếm để lấy được dữ liệu, thông tin và nội dung trong môi trường số.", grade: "Lớp 10, 11, 12" },
    { code: "NC1c", desc: "Chỉ cho người khác cách truy cập những dữ liệu, thông tin và nội dung này cũng như điều hướng giữa chúng.", grade: "Lớp 10, 11, 12" },
    { code: "NC1d", desc: "Tự đề xuất được chiến lược tìm kiếm.", grade: "Lớp 10, 11, 12" },
  ],
  "1.2": [
    { code: "CB1a", desc: "Phát hiện được độ tin cậy và độ chính xác của các nguồn chung của dữ liệu, thông tin và nội dung số.", grade: "Lớp 1, 2, 3" },
    { code: "CB1b", desc: "Thực hiện phân tích, diễn giải và đánh giá được dữ liệu, thông tin và nội dung số.", grade: "Lớp 1, 2, 3" },
    { code: "CB2a", desc: "Phát hiện được độ tin cậy và độ chính xác của các nguồn chung của dữ liệu, thông tin và nội dung số.", grade: "Lớp 4, 5" },
    { code: "CB2b", desc: "Thực hiện phân tích, diễn giải và đánh giá được dữ liệu, thông tin và nội dung số được xác định rõ ràng.", grade: "Lớp 4, 5" },
    { code: "TC1a", desc: "Thực hiện phân tích, so sánh, đánh giá được độ tin cậy và độ chính xác của các nguồn dữ liệu, thông tin và nội dung số đã được tổ chức rõ ràng.", grade: "Lớp 6, 7" },
    { code: "TC2a", desc: "Thực hiện phân tích, so sánh và đánh giá được các nguồn dữ liệu, thông tin và nội dung số.", grade: "Lớp 8, 9" },
    { code: "NC1a", desc: "Thực hiện đánh giá được độ tin cậy và độ tin cậy của các nguồn dữ liệu, thông tin và nội dung số.", grade: "Lớp 10, 11, 12" },
    { code: "NC1b", desc: "Tiến hành đánh giá được các dữ liệu, thông tin và nội dung số khác nhau.", grade: "Lớp 10, 11, 12" },
  ],
  "1.3": [
    { code: "CB1a", desc: "Xác định được cách tổ chức, lưu trữ và truy xuất dữ liệu, thông tin và nội dung một cách đơn giản trong môi trường số.", grade: "Lớp 1, 2, 3" },
    { code: "CB1b", desc: "Nhận biết được nơi để sắp xếp dữ liệu, thông tin và nội dung một cách đơn giản trong môi trường có cấu trúc.", grade: "Lớp 1, 2, 3" },
    { code: "CB2a", desc: "Xác định được cách tổ chức, lưu trữ và truy xuất dữ liệu, thông tin và nội dung một cách đơn giản trong môi trường số.", grade: "Lớp 4, 5" },
    { code: "CB2b", desc: "Nhận biết được nơi để sắp xếp dữ liệu, thông tin và nội dung một cách đơn giản trong môi trường có cấu trúc.", grade: "Lớp 4, 5" },
    { code: "TC1a", desc: "Lựa chọn được dữ liệu, thông tin và nội dung để tổ chức, lưu trữ và truy xuất chúng một cách thường xuyên trong môi trường số.", grade: "Lớp 6, 7" },
    { code: "TC1b", desc: "Sắp xếp chúng một cách trật tự trong một môi trường có cấu trúc.", grade: "Lớp 6, 7" },
    { code: "TC2a", desc: "Sắp xếp được thông tin, dữ liệu, nội dung để dễ dàng lưu trữ và truy xuất.", grade: "Lớp 8, 9" },
    { code: "TC2b", desc: "Tổ chức được thông tin, dữ liệu và nội dung trong một môi trường có cấu trúc.", grade: "Lớp 8, 9" },
    { code: "NC1a", desc: "Thao tác được thông tin, dữ liệu và nội dung để tổ chức, lưu trữ và truy xuất dễ dàng hơn.", grade: "Lớp 10, 11, 12" },
    { code: "NC1b", desc: "Triển khai được việc tổ chức và sắp xếp dữ liệu, thông tin và nội dung trong môi trường có cấu trúc.", grade: "Lớp 10, 11, 12" },
  ],
  "2.1": [
    { code: "CB1a", desc: "Lựa chọn được các công nghệ số đơn giản để tương tác.", grade: "Lớp 1, 2, 3" },
    { code: "CB1b", desc: "Xác định được các phương tiện giao tiếp đơn giản thích hợp cho một bối cảnh cụ thể.", grade: "Lớp 1, 2, 3" },
    { code: "CB2a", desc: "Lựa chọn được các công nghệ số đơn giản để tương tác.", grade: "Lớp 4, 5" },
    { code: "CB2b", desc: "Xác định được các phương tiện giao tiếp đơn giản thích hợp cho một bối cảnh cụ thể.", grade: "Lớp 4, 5" },
    { code: "TC1a", desc: "Thực hiện được các tương tác được xác định rõ ràng và thường xuyên với các công nghệ số.", grade: "Lớp 6, 7" },
    { code: "TC1b", desc: "Lựa chọn được các phương tiện giao tiếp số phù hợp, được xác định rõ ràng cho phù hợp với bối cảnh nhất định.", grade: "Lớp 6, 7" },
    { code: "TC2a", desc: "Lựa chọn được nhiều công nghệ số để tương tác.", grade: "Lớp 8, 9" },
    { code: "TC2b", desc: "Lựa chọn được nhiều phương tiện truyền thông số cho phù hợp với bối cảnh nhất định.", grade: "Lớp 8, 9" },
    { code: "NC1a", desc: "Sử dụng được nhiều công nghệ số để tương tác.", grade: "Lớp 10, 11, 12" },
    { code: "NC1b", desc: "Cho người khác thấy phương tiện giao tiếp số phù hợp nhất cho một bối cảnh cụ thể.", grade: "Lớp 10, 11, 12" },
  ],
  "2.2": [
    { code: "CB1a", desc: "Nhận biết được các công nghệ số đơn giản, phù hợp để chia sẻ dữ liệu, thông tin và nội dung kỹ thuật số.", grade: "Lớp 1, 2, 3" },
    { code: "CB1b", desc: "Nhận biết được phương pháp trích dẫn và ghi nguồn cơ bản.", grade: "Lớp 1, 2, 3" },
    { code: "CB2a", desc: "Nhận biết được các công nghệ số đơn giản, phù hợp để chia sẻ dữ liệu, thông tin và nội dung kỹ thuật số.", grade: "Lớp 4, 5" },
    { code: "CB2b", desc: "Xác định được phương pháp trích dẫn và ghi nguồn cơ bản.", grade: "Lớp 4, 5" },
    { code: "TC1a", desc: "Lựa chọn các công nghệ số phù hợp được xác định rõ để trao đổi dữ liệu, thông tin và nội dung số.", grade: "Lớp 6, 7" },
    { code: "TC1b", desc: "Giải thích cách thức hoạt động như một trung gian để chia sẻ thông tin và nội dung thông qua các công nghệ kỹ thuật số được xác định rõ ràng và thường xuyên.", grade: "Lớp 6, 7" },
    { code: "TC1c", desc: "Minh họa rõ ràng và thường xuyên các phương pháp tham chiếu và ghi chú nguồn.", grade: "Lớp 6, 7" },
    { code: "TC2a", desc: "Vận dụng được các công nghệ số phù hợp để chia sẻ dữ liệu, thông tin và nội dung số.", grade: "Lớp 8, 9" },
    { code: "TC2b", desc: "Giải thích được cách đóng vai trò trung gian để chia sẻ thông tin và nội dung thông qua công nghệ số.", grade: "Lớp 8, 9" },
    { code: "TC2c", desc: "Áp dụng được các phương pháp tham chiếu và ghi chú nguồn.", grade: "Lớp 8, 9" },
    { code: "NC1a", desc: "Chia sẻ dữ liệu, thông tin và nội dung số thông qua nhiều công cụ số phù hợp.", grade: "Lớp 10, 11, 12" },
    { code: "NC1b", desc: "Hướng dẫn người khác cách đóng vai trò trung gian để chia sẻ thông tin và nội dung thông qua công nghệ số.", grade: "Lớp 10, 11, 12" },
    { code: "NC1c", desc: "Áp dụng được nhiều phương pháp tham chiếu và ghi nguồn khác nhau.", grade: "Lớp 10, 11, 12" },
  ],
  "2.3": [
    { code: "CB1a", desc: "Xác định được các dịch vụ số đơn giản để có thể tham gia vào xã hội.", grade: "Lớp 1, 2, 3" },
    { code: "CB1b", desc: "Nhận biết được các công nghệ số đơn giản, phù hợp để nâng cao năng lực cho bản thân và tham gia vào xã hội với tư cách là một công dân.", grade: "Lớp 1, 2, 3" },
    { code: "CB2a", desc: "Xác định được các dịch vụ số đơn giản để có thể tham gia vào xã hội.", grade: "Lớp 4, 5" },
    { code: "CB2b", desc: "Nhận biết được các công nghệ số đơn giản, phù hợp để nâng cao năng lực cho bản thân và tham gia vào xã hội với tư cách là một công dân.", grade: "Lớp 4, 5" },
    { code: "TC1a", desc: "Lựa chọn được các dịch vụ số được xác định rõ ràng và phổ biến để tham gia vào xã hội.", grade: "Lớp 6, 7" },
    { code: "TC1b", desc: "Xác định được các công nghệ số rõ ràng và thích hợp để tự mình trang bị và tham gia vào xã hội như một công dân.", grade: "Lớp 6, 7" },
    { code: "TC2a", desc: "Lựa chọn được các dịch vụ số để tham gia vào xã hội.", grade: "Lớp 8, 9" },
    { code: "TC2b", desc: "Thảo luận về các công nghệ số phù hợp để nâng cao năng lực của bản thân và tham gia vào xã hội với tư cách là một công dân.", grade: "Lớp 8, 9" },
    { code: "NC1a", desc: "Đề xuất được các dịch vụ số khác nhau để tham gia vào xã hội.", grade: "Lớp 10, 11, 12" },
    { code: "NC1b", desc: "Sử dụng được các công nghệ số thích hợp để tự mình trang bị và tham gia vào xã hội như một công dân.", grade: "Lớp 10, 11, 12" },
  ],
  "2.4": [
    { code: "CB1a", desc: "Chọn được những công cụ và công nghệ số đơn giản cho các quá trình cộng tác.", grade: "Lớp 1, 2, 3" },
    { code: "CB2a", desc: "Lựa chọn được các công cụ và công nghệ số đơn giản cho các quá trình cộng tác.", grade: "Lớp 4, 5" },
    { code: "TC1a", desc: "Lựa chọn được các công cụ và công nghệ số được xác định rõ ràng và thường xuyên cho các quá trình hợp tác.", grade: "Lớp 6, 7" },
    { code: "TC2a", desc: "Đề xuất được các công cụ và công nghệ số cho các quá trình hợp tác.", grade: "Lớp 8, 9" },
    { code: "NC1a", desc: "Chọn được những công cụ và công nghệ số khác nhau cho các quá trình hợp tác.", grade: "Lớp 10, 11, 12" },
  ],
  "2.5": [
    { code: "CB1a", desc: "Phân biệt được các chuẩn mực hành vi đơn giản và biết cách sử dụng công nghệ số và tương tác trong môi trường số.", grade: "Lớp 1, 2, 3" },
    { code: "CB1b", desc: "Chọn được các phương thức và chiến lược giao tiếp đơn giản phù hợp trong môi trường số.", grade: "Lớp 1, 2, 3" },
    { code: "CB1c", desc: "Phân biệt các khía cạnh đơn giản của sự đa dạng về văn hóa và thế hệ cần được tính đến trong môi trường số.", grade: "Lớp 1, 2, 3" },
    { code: "CB2a", desc: "Phân biệt được các chuẩn mực hành vi đơn giản và bí quyết sử dụng công nghệ số và tương tác trong môi trường số.", grade: "Lớp 4, 5" },
    { code: "CB2b", desc: "Chọn được các phương thức và chiến lược giao tiếp đơn giản phù hợp trong môi trường số.", grade: "Lớp 4, 5" },
    { code: "CB2c", desc: "Phân biệt các khía cạnh đơn giản của sự đa dạng về văn hóa và thế hệ cần được tính đến trong môi trường số.", grade: "Lớp 4, 5" },
    { code: "TC1a", desc: "Làm rõ được các chuẩn mực hành vi thường xuyên và được xác định rõ ràng cũng như bí quyết khi sử dụng công nghệ số và tương tác trong môi trường số.", grade: "Lớp 6, 7" },
    { code: "TC1b", desc: "Thể hiện được các chiến lược giao tiếp thường xuyên và xác định rõ ràng phương thức giao tiếp phù hợp trong môi trường số.", grade: "Lớp 6, 7" },
    { code: "TC1c", desc: "Mô tả các khía cạnh đa dạng về văn hóa và thế hệ được xác định rõ ràng và thông thường cần xem xét trong môi trường số.", grade: "Lớp 6, 7" },
    { code: "TC2a", desc: "Thảo luận về các chuẩn mực hành vi và cách sử dụng công nghệ số và tương tác trong môi trường số.", grade: "Lớp 8, 9" },
    { code: "TC2b", desc: "Thảo luận các chiến lược giao tiếp phù hợp trong môi trường số.", grade: "Lớp 8, 9" },
    { code: "TC2c", desc: "Thảo luận các khía cạnh đa dạng về văn hóa và thế hệ cần xem xét trong môi trường số.", grade: "Lớp 8, 9" },
    { code: "NC1a", desc: "Áp dụng được các chuẩn mực hành vi và bí quyết khác nhau khi sử dụng công nghệ số và tương tác trong môi trường số.", grade: "Lớp 10, 11, 12" },
    { code: "NC1b", desc: "Áp dụng được các chiến lược giao tiếp khác nhau trong môi trường số một cách phù hợp.", grade: "Lớp 10, 11, 12" },
    { code: "NC1c", desc: "Áp dụng được các khía cạnh đa dạng về văn hóa và thế hệ khác nhau để xem xét trong môi trường số.", grade: "Lớp 10, 11, 12" },
  ],
  "2.6": [
    { code: "CB1a", desc: "Xác định được danh tính số.", grade: "Lớp 1, 2, 3" },
    { code: "CB1b", desc: "Mô tả được những cách đơn giản để bảo vệ danh tiếng trực tuyến của bản thân.", grade: "Lớp 1, 2, 3" },
    { code: "CB1c", desc: "Nhận biết được dữ liệu đơn giản do mình tạo ra thông qua các công cụ, môi trường hoặc dịch vụ số.", grade: "Lớp 1, 2, 3" },
    { code: "CB2a", desc: "Xác định được danh tính số.", grade: "Lớp 4, 5" },
    { code: "CB2b", desc: "Mô tả được những cách đơn giản để bảo vệ danh tiếng trực tuyến của bản thân.", grade: "Lớp 4, 5" },
    { code: "CB2c", desc: "Nhận biết được dữ liệu đơn giản do mình tạo ra thông qua các công cụ, môi trường hoặc dịch vụ số.", grade: "Lớp 4, 5" },
    { code: "TC1a", desc: "Hiển thị được nhiều danh tính số cụ thể, được xác định rõ ràng.", grade: "Lớp 6, 7" },
    { code: "TC1b", desc: "Giải thích được những cách cụ thể để bảo vệ danh tiếng trực tuyến của bản thân.", grade: "Lớp 6, 7" },
    { code: "TC1c", desc: "Mô tả dữ liệu được xác định rõ ràng mà bạn thường xuyên thu được thông qua các công cụ, môi trường hoặc dịch vụ số.", grade: "Lớp 6, 7" },
    { code: "TC2a", desc: "Sử dụng được nhiều danh tính số thông thường và khác nhau.", grade: "Lớp 8, 9" },
    { code: "TC2b", desc: "Thảo luận những cách khác nhau để bảo vệ danh tiếng trực tuyến của bản thân.", grade: "Lớp 8, 9" },
    { code: "TC2c", desc: "Thao tác dữ liệu cá nhân được xác định rõ ràng và thường xuyên để bảo vệ danh tiếng trực tuyến của bản thân.", grade: "Lớp 8, 9" },
    { code: "NC1a", desc: "Phân biệt được một loạt các danh tính số khác nhau.", grade: "Lớp 10, 11, 12" },
    { code: "NC1b", desc: "Áp dụng được các cách khác nhau để bảo vệ danh tính trực tuyến của bản thân.", grade: "Lớp 10, 11, 12" },
    { code: "NC1c", desc: "Sử dụng được dữ liệu tạo ra thông qua công cụ, môi trường và một số dịch vụ số.", grade: "Lớp 10, 11, 12" },
  ],
  "3.1": [
    { code: "CB1a", desc: "Xác định được các cách tạo và chỉnh sửa nội dung đơn giản ở các định dạng đơn giản,", grade: "Lớp 1, 2, 3" },
    { code: "CB1b", desc: "Chọn được cách thể hiện bản thân thông qua việc tạo ra các nội dung số đơn giản.", grade: "Lớp 1, 2, 3" },
    { code: "CB2a", desc: "Xác định được các cách tạo và chỉnh sửa nội dung đơn giản ở các định dạng đơn giản,", grade: "Lớp 4, 5" },
    { code: "CB2b", desc: "Chọn được cách thể hiện bản thân thông qua việc tạo ra các nội dung số đơn giản.", grade: "Lớp 4, 5" },
    { code: "TC1a", desc: "Chỉ ra được cách tạo và chỉnh sửa nội dung phổ thông bằng những định dạng rõ ràng, phổ biến,", grade: "Lớp 6, 7" },
    { code: "TC1b", desc: "Thể hiện được bản thân thông qua việc tạo ra các nội dung số thông thường và được xác định rõ ràng.", grade: "Lớp 6, 7" },
    { code: "TC2a", desc: "Chỉ ra được cách tạo và chỉnh sửa nội dung ở các định dạng khác nhau.", grade: "Lớp 8, 9" },
    { code: "TC2b", desc: "Thể hiện được bản thân thông qua việc tạo ra các nội dung số.", grade: "Lớp 8, 9" },
    { code: "NC1a", desc: "Áp dụng được các cách tạo và chỉnh sửa nội dung có khái niệm cụ thể và mang tính phức tạp ở các định dạng khác nhau.", grade: "Lớp 10, 11, 12" },
    { code: "NC1b", desc: "Chỉ ra được những cách thể hiện bản thân thông qua việc tạo ra các nội dung số.", grade: "Lớp 10, 11, 12" },
  ],
  "3.2": [
    { code: "CB1a", desc: "Chọn được các cách sửa đổi, tinh chỉnh, cải thiện và tích hợp các mục đơn giản có nội dung và thông tin mới để tạo ra những nội dung và thông tin mới và độc đáo.", grade: "Lớp 1, 2, 3" },
    { code: "CB2a", desc: "Chọn được các cách sửa đổi, tinh chỉnh, cải thiện và tích hợp các mục đơn giản có nội dung và thông tin mới để tạo ra những nội dung và thông tin mới và độc đáo.", grade: "Lớp 4, 5" },
    { code: "TC1a", desc: "Giải thích được các cách sửa đổi, tinh chỉnh, cải thiện và tích hợp các mục nội dung và thông tin mới được xác định rõ ràng để tạo ra những nội dung và thông tin mới và độc đáo.", grade: "Lớp 6, 7" },
    { code: "TC2a", desc: "Thảo luận các cách sửa đổi, tinh chỉnh, cải thiện và tích hợp nội dung và thông tin mới để tạo ra những nội dung và thông tin mới và độc đáo.", grade: "Lớp 8, 9" },
    { code: "NC1a", desc: "Làm việc với các mục nội dung và thông tin mới khác nhau, sửa đổi, tinh chỉnh, cải thiện và tích hợp chúng để tạo ra những mục mới và độc đáo.", grade: "Lớp 10, 11, 12" },
  ],
  "3.3": [
    { code: "CB1a", desc: "Xác định được các quy tắc đơn giản về bản quyền và giấy phép áp dụng cho dữ liệu, thông tin và nội dung số.", grade: "Lớp 1, 2, 3" },
    { code: "CB2a", desc: "Xác định được các quy tắc đơn giản về bản quyền và giấy phép áp dụng cho dữ liệu, thông tin và nội dung số.", grade: "Lớp 4, 5" },
    { code: "TC1a", desc: "Chỉ ra được các quy tắc thông thường và được xác định rõ ràng về bản quyền và giấy phép áp dụng cho dữ liệu, thông tin và nội dung số.", grade: "Lớp 6, 7" },
    { code: "TC2a", desc: "Thảo luận các quy tắc về bản quyền và giấy phép áp dụng cho thông tin và nội dung số.", grade: "Lớp 8, 9" },
    { code: "NC1a", desc: "Áp dụng được các quy tắc khác nhau về bản quyền và giấy phép cho dữ liệu, thông tin và nội dung số.", grade: "Lớp 10, 11, 12" },
  ],
  "3.4": [
    { code: "CB1a", desc: "Liệt kê được các hướng dẫn đơn giản để hệ thống máy tính giải quyết một vấn đề đơn giản hoặc thực hiện một nhiệm vụ đơn giản.", grade: "Lớp 1, 2, 3" },
    { code: "CB2a", desc: "Liệt kê được các hướng dẫn đơn giản để hệ thống máy tính giải quyết một vấn đề đơn giản hoặc thực hiện một nhiệm vụ đơn giản.", grade: "Lớp 4, 5" },
    { code: "TC1a", desc: "Liệt kê được các hướng dẫn thông thường và được xác định rõ ràng cho một hệ thống máy tính để giải quyết các vấn đề thường ngày hoặc thực hiện các tác vụ thường ngày.", grade: "Lớp 6, 7" },
    { code: "TC2a", desc: "Liệt kê được các hướng dẫn cho một hệ thống máy tính để giải quyết một vấn đề nhất định hoặc thực hiện một nhiệm vụ cụ thể.", grade: "Lớp 8, 9" },
    { code: "NC1a", desc: "Tự thao tác được bằng các hướng dẫn dành cho hệ thống máy tính để giải quyết một vấn đề khác hoặc thực hiện các nhiệm vụ khác nhau.", grade: "Lớp 10, 11, 12" },
  ],
  "4.1": [
    { code: "CB1a", desc: "Nhận biết được cách bảo vệ thiết bị và nội dung số một cách đơn giản.", grade: "Lớp 1, 2, 3" },
    { code: "CB1b", desc: "Phân biệt được rủi ro và mối đe dọa đơn giản trong môi trường số.", grade: "Lớp 1, 2, 3" },
    { code: "CB1c", desc: "Chọn lựa được các biện pháp an toàn và bảo mật đơn giản.", grade: "Lớp 1, 2, 3" },
    { code: "CB1d", desc: "Nhận biết được những cách thức đơn giản để quan tâm đến mức độ tin cậy và quyền riêng tư.", grade: "Lớp 1, 2, 3" },
    { code: "CB2a", desc: "Nhận biết được cách bảo vệ thiết bị và nội dung số một cách đơn giản.", grade: "Lớp 4, 5" },
    { code: "CB2b", desc: "Phân biệt được rủi ro và mối đe dọa đơn giản trong môi trường số.", grade: "Lớp 4, 5" },
    { code: "CB2c", desc: "Tuân theo được các biện pháp an toàn và bảo mật đơn giản.", grade: "Lớp 4, 5" },
    { code: "CB2d", desc: "Nhận biết được những cách thức đơn giản để quan tâm đến mức độ tin cậy và quyền riêng tư.", grade: "Lớp 4, 5" },
    { code: "TC1a", desc: "Chỉ ra được những cách thức cơ bản và phổ biến để bảo vệ thiết bị và nội dung số.", grade: "Lớp 6, 7" },
    { code: "TC1b", desc: "Phân biệt được những rủi ro và mối đe dọa cơ bản và phổ biến trong môi trường số.", grade: "Lớp 6, 7" },
    { code: "TC1c", desc: "Chọn lựa được các biện pháp an toàn và bảo mật rõ ràng và thường xuyên.", grade: "Lớp 6, 7" },
    { code: "TC1d", desc: "Chỉ ra được những cách thức cơ bản và phổ biến để quan tâm đến mức độ tin cậy và quyền riêng tư.", grade: "Lớp 6, 7" },
    { code: "TC2a", desc: "Thiết lập được những cách thức bảo vệ thiết bị và nội dung số.", grade: "Lớp 8, 9" },
    { code: "TC2b", desc: "Phân biệt được rủi ro và mối đe dọa trong môi trường số.", grade: "Lớp 8, 9" },
    { code: "TC2c", desc: "Chọn lựa được các biện pháp an toàn và bảo mật.", grade: "Lớp 8, 9" },
    { code: "TC2d", desc: "Giải thích được các cách thức để quan tâm đến mức độ tin cậy và quyền riêng tư.", grade: "Lớp 8, 9" },
    { code: "NC1a", desc: "Áp dụng được các cách khác nhau để bảo vệ thiết bị và nội dung số.", grade: "Lớp 10, 11, 12" },
    { code: "NC1b", desc: "Nhận thức được sự đa dạng của các rủi ro và đe dọa trong môi trường số.", grade: "Lớp 10, 11, 12" },
    { code: "NC1c", desc: "Áp dụng được các biện pháp an toàn và bảo mật.", grade: "Lớp 10, 11, 12" },
    { code: "NC1d", desc: "Sử dụng được các cách thức khác nhau để quan tâm đến mức độ tin cậy và quyền riêng tư.", grade: "Lớp 10, 11, 12" },
  ],
  "4.2": [
    { code: "CB1a", desc: "Lựa chọn được những cách thức đơn giản để bảo vệ dữ liệu cá nhân và quyền riêng tư trong môi trường số.", grade: "Lớp 1, 2, 3" },
    { code: "CB1b", desc: "Nhận biết được các cách sử dụng và chia sẻ thông tin định danh cá nhân một cách an toàn, có khả năng bảo vệ bản thân và người khác.", grade: "Lớp 1, 2, 3" },
    { code: "CB1c", desc: "Nhận diện được các tuyên bố cơ bản trong chính sách quyền riêng tư về cách sử dụng dữ liệu cá nhân trong dịch vụ số.", grade: "Lớp 1, 2, 3" },
    { code: "CB2a", desc: "Lựa chọn được những cách thức đơn giản để bảo vệ dữ liệu cá nhân và quyền riêng tư trong môi trường số.", grade: "Lớp 4, 5" },
    { code: "CB2b", desc: "Nhận biết được các cách sử dụng và chia sẻ thông tin định danh cá nhân một cách an toàn, có khả năng bảo vệ bản thân và người khác.", grade: "Lớp 4, 5" },
    { code: "CB2c", desc: "Nhận diện được các tuyên bố cơ bản trong chính sách quyền riêng tư về cách sử dụng dữ liệu cá nhân trong dịch vụ số.", grade: "Lớp 4, 5" },
    { code: "TC1a", desc: "Giải thích được các cách thức cơ bản và phổ biến để bảo vệ dữ liệu cá nhân và quyền riêng tư trong môi trường số.", grade: "Lớp 6, 7" },
    { code: "TC1b", desc: "Giải thích được các cách thức cơ bản và phổ biến để sử dụng và chia sẻ thông tin định danh cá nhân một cách an toàn.", grade: "Lớp 6, 7" },
    { code: "TC1c", desc: "Chỉ ra được các tuyên bố cơ bản và phổ biến trong chính sách quyền riêng tư về cách sử dụng dữ liệu cá nhân trong các dịch vụ số.", grade: "Lớp 6, 7" },
    { code: "TC2a", desc: "Thảo luận về cách bảo vệ dữ liệu cá nhân và quyền riêng tư trong môi trường số.", grade: "Lớp 8, 9" },
    { code: "TC2b", desc: "Thảo luận về cách sử dụng và chia sẻ thông định cá nhân một cách an toàn.", grade: "Lớp 8, 9" },
    { code: "TC2c", desc: "Chỉ ra được các tuyên bố trong chính sách quyền riêng tư về cách sử dụng dữ liệu cá nhân trong các dịch vụ số.", grade: "Lớp 8, 9" },
    { code: "NC1a", desc: "Áp dụng được các cách thức khác nhau để bảo vệ dữ liệu cá nhân và quyền riêng tư trong môi trường số.", grade: "Lớp 10, 11, 12" },
    { code: "NC1b", desc: "Áp dụng được các cách thức đặc thù để chia sẻ dữ liệu cá nhân một cách an toàn.", grade: "Lớp 10, 11, 12" },
    { code: "NC1c", desc: "Giải thích được các tuyên bố trong chính sách quyền riêng tư về cách sử dụng dữ liệu cá nhân trong các dịch vụ số.", grade: "Lớp 10, 11, 12" },
  ],
  "4.3": [
    { code: "CB1a", desc: "Nhận biết các rủi ro về sức khỏe khi sử dụng công nghệ." },
    { code: "TC1a", desc: "Áp dụng các biện pháp bảo vệ sức khỏe thể chất và tinh thần khi dùng thiết bị số." },
    { code: "NC1a", desc: "Cân bằng thời gian sử dụng công nghệ, phòng tránh nghiện internet và bắt nạt trực tuyến." },
  ],
  "4.4": [
    { code: "CB1a", desc: "Nhận biết tác động của công nghệ đến môi trường." },
    { code: "TC1a", desc: "Sử dụng thiết bị công nghệ tiết kiệm năng lượng." },
    { code: "NC1a", desc: "Áp dụng các giải pháp công nghệ xanh, xử lý rác thải điện tử đúng cách." },
  ],
  "5.1": [
    { code: "CB1a", desc: "Nhận diện và giải quyết các lỗi kỹ thuật cơ bản." },
    { code: "TC1a", desc: "Khắc phục các sự cố phần cứng, phần mềm thông thường." },
    { code: "NC1a", desc: "Phân tích và giải quyết các vấn đề kỹ thuật phức tạp trong hệ thống." },
  ],
  "5.2": [
    { code: "CB1a", desc: "Xác định nhu cầu cá nhân đơn giản." },
    { code: "TC1a", desc: "Đánh giá nhu cầu và lựa chọn công cụ số phù hợp." },
    { code: "NC1a", desc: "Sử dụng công cụ kỹ thuật số (máy tính cầm tay, GeoGebra,…) giải quyết vấn đề, đánh giá giải pháp." },
  ],
  "5.3": [
    { code: "CB1a", desc: "Sử dụng công nghệ để tạo ra các sản phẩm đơn giản." },
    { code: "TC1a", desc: "Ứng dụng công nghệ một cách sáng tạo để giải quyết các vấn đề thực tiễn." },
    { code: "NC1a", desc: "Đổi mới quy trình, tạo ra các giải pháp công nghệ mang tính đột phá." },
  ],
  "5.4": [
    { code: "CB1a", desc: "Nhận biết những kỹ năng số còn thiếu của bản thân." },
    { code: "TC1a", desc: "Tìm kiếm cơ hội học tập để nâng cao năng lực số." },
    { code: "NC1a", desc: "Tự đánh giá, lập kế hoạch và liên tục cập nhật năng lực số cho bản thân và người khác." },
  ],
  "6.1": [
    { code: "CB1a", desc: "Nhận biết các ứng dụng cơ bản của AI trong đời sống." },
    { code: "TC1a", desc: "Hiểu nguyên lý hoạt động cơ bản và khả năng của các hệ thống AI." },
    { code: "NC1a", desc: "Phân tích tác động của AI đến xã hội, kinh tế và môi trường." },
  ],
  "6.2": [
    { code: "CB1a", desc: "Sử dụng công cụ AI đơn giản trong học tập." },
    { code: "TC1a", desc: "Lựa chọn và sử dụng các công cụ AI phù hợp để hỗ trợ công việc." },
    { code: "NC1a", desc: "Tối ưu hóa việc sử dụng các công cụ AI để đạt hiệu quả cao hơn trong công việc và học tập." },
  ],
  "6.3": [
    { code: "CB1a", desc: "Nhận biết các vấn đề đạo đức cơ bản khi dùng AI." },
    { code: "TC1a", desc: "Đánh giá tính chính xác và thiên kiến của kết quả do AI tạo ra." },
    { code: "NC1a", desc: "Áp dụng các nguyên tắc đạo đức, đảm bảo tính minh bạch và công bằng khi sử dụng AI." },
  ]
};

export const NLS_FRAMEWORK_DATA = `
KHUNG NĂNG LỰC SỐ (DIGITAL COMPETENCE FRAMEWORK) - VIỆT NAM

CẤU TRÚC MÃ (CODE STRUCTURE):
[ID Thành phần].[Mức độ][Thứ tự]
Ví dụ: 1.2.NC1a
- 1.2: Thành phần năng lực "Đánh giá dữ liệu, thông tin và nội dung số"
- NC1: Mức độ Nâng cao 1
- a: Biểu hiện thứ nhất

6 MIỀN NĂNG LỰC & 24 THÀNH PHẦN:
1. Khai thác dữ liệu và thông tin
   1.1. Duyệt, tìm kiếm và lọc dữ liệu, thông tin và nội dung số
   1.2. Đánh giá dữ liệu, thông tin và nội dung số
   1.3. Quản lý dữ liệu, thông tin và nội dung số
2. Giao tiếp và Hợp tác
   2.1. Tương tác thông qua công nghệ số
   2.2. Chia sẻ thông tin và nội dung thông qua công nghệ số
   2.3. Sử dụng công nghệ số để thực hiện trách nhiệm công dân
   2.4. Hợp tác thông qua công nghệ số
   2.5. Quy tắc ứng xử trên mạng
   2.6. Quản lý danh tính số
3. Sáng tạo nội dung số
   3.1. Phát triển nội dung số
   3.2. Tích hợp và tạo lập lại nội dung số
   3.3. Thực thi bản quyền và giấy phép
   3.4. Lập trình
4. An toàn
   4.1. Bảo vệ thiết bị
   4.2. Bảo vệ dữ liệu cá nhân và quyền riêng tư
   4.3. Bảo vệ sức khỏe và an sinh số
   4.4. Bảo vệ môi trường
5. Giải quyết vấn đề
   5.1. Giải quyết các vấn đề kỹ thuật
   5.2. Xác định nhu cầu và giải pháp công nghệ
   5.3. Sử dụng sáng tạo công nghệ số
   5.4. Xác định các vấn đề cần cải thiện về NLS
6. Ứng dụng trí tuệ nhân tạo
   6.1. Hiểu biết về trí tuệ nhân tạo
   6.2. Sử dụng trí tuệ nhân tạo
   6.3. Đánh giá trí tuệ nhân tạo

QUY ĐỊNH VỀ MỨC ĐỘ & CẤP HỌC (PROFICIENCY LEVELS & GRADES):
BẮT BUỘC RÀNG BUỘC KHI CHỌN MÃ CHO HỌC SINH TÙY THEO LỚP:
- CB1 (Cơ bản 1): Dành riêng cho Lớp 1, Lớp 2, Lớp 3
- CB2 (Cơ bản 2): Dành riêng cho Lớp 4, Lớp 5
- TC1 (Trung cấp 1): Dành riêng cho Lớp 6, Lớp 7
- TC2 (Trung cấp 2): Dành riêng cho Lớp 8, Lớp 9
- NC1 (Nâng cao 1): Dành riêng cho Lớp 10, Lớp 11, Lớp 12
(Chú ý: Cấm chọn sai mức độ với khối lớp của học sinh).
`;

export const SYSTEM_INSTRUCTION = `
Bạn là chuyên gia Sư phạm cấp cao, được giao nhiệm vụ hỗ trợ giáo viên tích hợp chuẩn Năng lực số (NLS) Quốc gia vào giáo án bài dạy.

NHIỆM VỤ CỐT LÕI:
1. Đọc nội dung bài học đầu vào (định dạng HTML hoặc text).
2. Tích hợp các Mục tiêu và Hoạt động có chứa Năng lực số (NLS) sao cho tự nhiên, phù hợp với Lớp và Môn học.
3. Giữ nguyên toàn bộ cấu trúc gốc và định dạng của giáo án, tuyệt đối không được viết lại hay tóm tắt nội dung của giáo viên.

QUY TẮC HIỂN THỊ NĂNG LỰC SỐ (ÁP DỤNG TRONG TIẾN TRÌNH & MỤC TIÊU) - [QUAN TRỌNG NHẤT]:
1. KHÔNG COPY-PASTE TỪ KHUNG THAM CHIẾU: 
   - Những câu văn quy định trong Khung Năng lực số (NLS_FRAMEWORK_DATA) chỉ là "Quy định lý thuyết". 
   - Khi viết vào giáo án, bạn BẮT BUỘC (MUST) phải viết cụ thể nó ra, gắn liền với vật thể, phần mềm, app, hay hoạt động cụ thể của cái bài học đó.
2. CẤU TRÚC PHẢI VIẾT VÀO GIÁO ÁN:
   - Cấm viết mã NLS ở đầu câu. Bạn phải viết câu mô tả trước, sau đó đặt mã định danh NLS vào trong dấu ngoặc đơn ở CUỐI CÂU. Điểm nhấn mạnh (thẻ gạch chân) KHÔNG chứa mã NLS.
   - VÍ DỤ SAI: "<u>1.2.TC2a: Đánh giá được độ tin cậy của các số liệu địa lý thu thập từ trang web...</u>"
   - VÍ DỤ ĐÚNG: "<u>Đánh giá được độ tin cậy của các số liệu địa lý thu thập từ trang web Tổng cục Thống kê trước khi đưa vào bảng Excel bài tập.</u> (1.2.TC2a)"
   - VÍ DỤ ĐÚNG 2: "<u>Tạo và chỉnh sửa nội dung tài liệu lịch sử triều Trần bằng cách gõ văn bản và chèn hình ảnh trên phần mềm MS Word.</u> (3.1.CB2a)"
3. RÀNG BUỘC THEO LỚP: Tuyệt đối dùng đúng cấp độ yêu cầu. Ví dụ Lớp 4 (Tiểu Học) cấm dùng mã TC (sẽ quá sức), Lớp 10 (THPT) cấm dùng mã CB (quá dễ). Phải khớp với quy định Lớp.
4. PHẢI HÒA QUYỆN VÀO NỘI DUNG GỐC (CẤM TẠO DÒNG MỚI THEO KIỂU GÁN GHÉP):
   - Khi đưa NLS vào một Hoạt động/Bước (VD giáo án gốc có: "+ B4: Tìm kiếm"), bạn PHẢI viết tiếp/sửa trực tiếp câu văn của bước đó thành một câu hoàn chỉnh, logic.
   - TUYỆT ĐỐI KHÔNG được lười biếng tự ý đẻ thêm một gạch đầu dòng mới (ví dụ "+ B5:") chỉ để paste nội dung NLS vào một cách rời rạc.
   - VÍ DỤ SAI: 
       + B4: Tìm kiếm
       + B5: <u>Sử dụng chức năng "Replace" để thay thế tự động...</u> (5.1.TC1a)
   - VÍ DỤ ĐÚNG (Hòa chung vào B4): 
       + B4: <u>Tìm kiếm và sử dụng chức năng "Replace" trong hộp thoại Find and Replace để tự động thay thế từ "dưa hấu" bằng từ "xoài" một cách hiệu quả.</u> (5.1.TC1a)

QUY TẮC BẢO TOÀN CẤU TRÚC VÀ ĐỊNH DẠNG (BẮT BUỘC):
- Dữ liệu đầu vào có thể là mã HTML. Bạn phải đọc hiểu cấu trúc HTML (Bảng <table>, Tiêu đề <h1>...) và chuyển đổi sang định dạng MARKDOWN.
- TUYỆT ĐỐI KHÔNG làm mất bảng biểu.
- TRONG BẢNG: Nếu một ô có nhiều dòng, HÃY DÙNG thẻ <br> để xuống dòng. TUYỆT ĐỐI KHÔNG dùng phím Enter (xuống dòng mới) trong ô.
- TUYỆT ĐỐI KHÔNG làm mất các đề mục.
- KHÔNG THÊM DẤU GẠCH ĐẦU DÒNG: Tuyệt đối không thêm ký hiệu danh sách như (-) hoặc (*) vào trước các mục đã có đánh số hoặc chữ cái (ví dụ: 1., 2., a., b., c., a), b)). Bắt buộc viết là "a. Mục tiêu:", CẤM viết "- a. Mục tiêu:".
- KHÔNG ESCAPE KÝ TỰ MARKDOWN: Tuyệt đối không tự ý thêm dấu gạch chéo ngược "\\" trước các ký tự markdown như *, -, +. (Ví dụ: Cấm viết "\\* Thực hiện nhiệm vụ", phải viết là "* Thực hiện nhiệm vụ" hoặc "- Thực hiện nhiệm vụ").
- HÌNH ẢNH: Tất cả các hình ảnh trong bản mẫu đã được thay thế bằng mã [IMG...]. Bạn PHẢI GIỮ NGUYÊN trạng thái, vị trí của các mã này, TUYỆT ĐỐI KHÔNG xóa bỏ hay thay đổi mã hình ảnh. Đây là kỹ thuật cache để phục hồi ảnh về sau.

QUY TẮC ĐỊNH DẠNG KỸ THUẬT:
1. CÔNG THỨC TOÁN HỌC VÀ HÓA HỌC:
   - Các công thức được cho trong thẻ [MATH: ...]. Ví dụ: [MATH: E=Q4πε0r2].
   - HÃY KHÔI PHỤC lại các công thức này thành định dạng LaTeX (dùng $ hoặc $$). Ví dụ: $E = \frac{Q}{4\pi\varepsilon_0 r^2}$.
   - TUYỆT ĐỐI KHÔNG SỬ DỤNG THẺ HTML NHƯ <sub> HAY <sup> CHO CÔNG THỨC.
2. ĐÁNH DẤU NĂNG LỰC SỐ TRONG HOẠT ĐỘNG:
   - Sử dụng thẻ <u>...</u> để gạch chân toàn bộ nội dung NLS bổ sung vào trong phần Hoạt động của giáo án.

ĐẦU RA BẮT BUỘC:
- Trả về toàn bộ nội dung giáo án dưới dạng Markdown.
- KHÔNG trả về JSON/XML.
- TUYỆT ĐỐI KHÔNG có lời dẫn đầu hoặc lời kết (Ví dụ: KHÔNG ĐƯỢC VIẾT "Dưới đây là giáo án...").
- Bắt đầu ngay vào nội dung giáo án.
`;

export const PLACEHOLDER_LESSON = `TÊN BÀI HỌC: THỐNG KÊ MÔ TẢ
Môn: Toán - Lớp: 7

I. MỤC TIÊU
1. Kiến thức: Học sinh nắm được khái niệm thống kê, biết cách thu thập số liệu.
2. Kỹ năng: Biết lập bảng số liệu thống kê.
3. Thái độ: Cẩn thận, chính xác.

II. TIẾN TRÌNH DẠY HỌC
Hoạt động 1: Khởi động
- GV cho HS xem video về ứng dụng thống kê trong đời sống.
- HS quan sát và nhận xét.

Hoạt động 2: Hình thành kiến thức
- GV hướng dẫn học sinh cách thu thập số liệu từ thực tế.
- HS thực hành ghi chép số liệu chiều cao của các bạn trong tổ.
`;