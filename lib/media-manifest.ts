export type EditorialVideo = {
  id: string;
  sourceFilename: string;
  src: string;
  poster: string;
  placement: string;
  note: string;
  bytes: number;
  sha256: string;
};

export const editorialVideos: EditorialVideo[] = [
  { id: "AA-0002", sourceFilename: "Camera_entering_luxury_boutique_1c0ad364_1080p-unmarked.mp4", src: "/media/phase2/aa-0002.mp4", poster: "/media/phase1/maison-interior.jpg", placement: "The Maison — arrival story", note: "Boutique entrance film; the depicted space is not verified as an Atelier Aurelia location.", bytes: 2620528, sha256: "6c752e77f44017d0218610dc46480aa42ab1b741c2d724fe55d860c066d9152a" },
  { id: "AA-0003", sourceFilename: "Camera_tracking_luxury_packaging…_cb95e772_1080p-unmarked.mp4", src: "/media/phase2/aa-0003.mp4", poster: "/media/phase2/posters/aa-0003-poster.jpg", placement: "Gifts — step 3, final presentation", note: "Ribboned package presentation. This is packaging presentation, not recipient unboxing or a promised service.", bytes: 2536109, sha256: "b7e7c08d10dda339d3f04938ac74f2f723467f207b0644c9e2cf23526f72e83b" },
  { id: "AA-0018", sourceFilename: "Diamond_collection_introduction_…_57840043_1080p-unmarked.mp4", src: "/media/phase2/aa-0018.mp4", poster: "/media/phase2/aa-0025.jpg", placement: "Diamond — editorial introduction", note: "Necklace and stone macro sequence; gem identity is not verified.", bytes: 2334238, sha256: "9b8cf15a3357f9c0212239262a212852dc35e6af8f7738633a4037d7492f3280" },
  { id: "AA-0039", sourceFilename: "Filming_kids_heirloom_jewelry_co…_c59a5e7a_1080p-unmarked.mp4", src: "/media/phase2/aa-0039.mp4", poster: "/media/phase2/aa-0043.jpg", placement: "Kids — heirloom still-life story", note: "Sampled frames show jewellery on marble, not a child wearing it.", bytes: 1551996, sha256: "101b785429fbb180f3dd3a9d145191ce496984baa34610416d4301f657f0c15a" },
  { id: "AA-0055", sourceFilename: "Luxury_diamond_necklace_film_gen…_e4990ff5_1080p-unmarked.mp4", src: "/media/phase2/aa-0055.mp4", poster: "/media/phase2/aa-0025.jpg", placement: "High Jewellery — macro study", note: "A loose stone-like subject is shown; identity, grade and certification are not established.", bytes: 1699050, sha256: "e1816a9523b4dcf5e6c2f6e348e97bdbb54e5c8a80964cfcff11a771921fbbd0" },
  { id: "AA-0063", sourceFilename: "Men's_jewelry_collection_film_df9da407_1080p-unmarked.mp4", src: "/media/phase2/aa-0063.mp4", poster: "/media/phase2/aa-0029.jpg", placement: "Men — collection story", note: "Men’s styling and material details are suggestions; product facts remain unverified.", bytes: 1597137, sha256: "02491d5f32f82473113e104f2c2b290d46f06c49ef689fc206b22f8879eaa200" },
  { id: "AA-0065", sourceFilename: "Model_wearing_diamond_necklace_b2df0350_1080p-unmarked.mp4", src: "/media/phase1/model-wearing-diamond-necklace-editorial.mp4", poster: "/media/phase1/hero-editorial-portrait.jpg", placement: "Homepage — primary cinematic hero", note: "Autoplay is muted, inline, visible-only and disabled for reduced motion or data-saver. Source review flags a potentially visible loop seam.", bytes: 2806201, sha256: "525f6f020e71f1065e6ee2ac7a76d78d767796a6cb1112868211e25778a5704d" },
  { id: "AA-0069", sourceFilename: "Model_wearing_diamond_necklace_p…_3bd5fb9e_1080p-unmarked.mp4", src: "/media/phase2/aa-0069.mp4", poster: "/media/phase1/hero-editorial-portrait.jpg", placement: "Women — contained editorial video", note: "Includes storyboard/multi-panel moments; intentionally kept in a contained module rather than a full-bleed hero.", bytes: 2255032, sha256: "aeea8486f072e15663a5b4e22b90eb26804af25d6385f791c8c96e82a97f7e75" },
  { id: "AA-0076", sourceFilename: "Precious_metals_collection_film_bb05643f_1080p-unmarked.mp4", src: "/media/phase2/aa-0076.mp4", poster: "/media/phase2/aa-0041.jpg", placement: "Precious Metals — surface study", note: "White-metal-looking band only; do not infer silver or platinum.", bytes: 2147861, sha256: "18df1fe2b04536f8b85dc8e76a0f0558388754871ca1dac2a63d095de3d168c3" },
  { id: "AA-0098", sourceFilename: "Woman_placing_necklace_in_box_3602a130_1080p-clean.mp4", src: "/media/phase2/aa-0098.mp4", poster: "/media/phase2/posters/aa-0098-poster.jpg", placement: "Gifts — step 2, preparation", note: "Hands place a necklace in an open box; use as preparation, before final packaging, not recipient unboxing.", bytes: 5204869, sha256: "c761a13ac7e65ff6b09c0f4b969bcf2af522c20417aff6d38fbc7488e26420df" },
];

export function getVideo(id: string) {
  return editorialVideos.find((video) => video.id === id);
}
