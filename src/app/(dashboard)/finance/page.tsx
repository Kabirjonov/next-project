import { FilterTabs } from "@/components/dashboard/finance/FilterTabs";
import { FinanceController } from "@/components/dashboard/finance/financeController";
import FinanceCards from "@/components/dashboard/finance/FinanceCards";
import { FinanceTransactionHeader } from "@/components/dashboard/finance/financeTransactionHeader";
import { FinanceTransactionList } from "@/components/dashboard/finance/financeTranactionList";

export default function Finance() {
	return (
		<div>
			<FinanceController />
			<FinanceCards />
			<FinanceTransactionHeader />
			<FilterTabs />
			<FinanceTransactionList />
		</div>
	);
}
