export const getLectureMetadataDownload = async (id: string) => {
  const res = await fetch(`/api/lectures/${id}/metadata/download`, {
    method: 'GET',
  });
  if (!res.ok) {
    const resData = await res.json();
    if (res.status === 400) {
      throw new Error(resData.message || 'Exceeded download limit!');
    } else {
      throw new Error(resData.message || 'Something went wrong!');
    }
  }
  const result = await res.blob();
  return result;
};
