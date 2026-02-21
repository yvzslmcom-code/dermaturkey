import type { WithId, Review } from "@/types";

interface ReviewCardProps {
  review: WithId<Review>;
}

export function ReviewCard({ review }: ReviewCardProps) {
  return (
    <div className="border rounded-xl p-4">
      <div className="flex items-start justify-between mb-2">
        <div>
          <p className="font-medium text-sm text-gray-900">
            {review.patientName} ✅
          </p>
          <p className="text-xs text-gray-400">
            {review.createdAt
              ? new Date(
                  (review.createdAt as unknown as { seconds: number }).seconds * 1000
                ).toLocaleDateString("tr-TR")
              : ""}
          </p>
        </div>
        <div className="flex items-center gap-1">
          <span className="text-yellow-500 text-sm">⭐</span>
          <span className="font-semibold text-sm">{review.overallRating}</span>
        </div>
      </div>
      {review.comment && (
        <p className="text-sm text-gray-600 mb-3">&ldquo;{review.comment}&rdquo;</p>
      )}
      {review.doctorReply && (
        <div className="bg-blue-50 rounded-lg p-3 text-sm">
          <p className="font-medium text-blue-700 mb-1">👩‍⚕️ Doktor yanıtı</p>
          <p className="text-blue-600">{review.doctorReply}</p>
        </div>
      )}
    </div>
  );
}
