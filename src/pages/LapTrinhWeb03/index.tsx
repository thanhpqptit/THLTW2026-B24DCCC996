import { useModel } from 'umi';

const LapTrinhWeb03 = () => {
	const duLieuLayTuStore = useModel('laptrinhweb');

	return (
		<>
			<h1>Lập trình web 03</h1>
			{duLieuLayTuStore.hang.map((item) => (
				<div>{item.hoTen}</div>
			))}
		</>
	);
};

export default LapTrinhWeb03;
